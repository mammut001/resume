import { isHeif, readHeif, tiffStart } from './heif.ts';
import { TAG, Tiff, isExif, isJpeg, readDetails, readJpeg, startsWith, type Directory } from './photo-location.ts';

/** Reads and changes the date a photo was taken. Pure functions on bytes, shared by the page and the tests. */

/** Dates here are milliseconds, counted as if the camera's clock ran on UTC: photo files rarely say which zone it was. */
export function parseTaken(taken: string | null | undefined): number | null {
  const parts = taken?.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/)?.slice(1).map(Number);
  if (!parts) return null;
  const [y, mo, d, h, mi, s] = parts;
  const date = new Date(0);
  date.setUTCFullYear(y, mo - 1, d);
  date.setUTCHours(h, mi, s);
  // Cameras without a set clock write "0000:00:00", which is no date.
  return y > 0 && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d ? date.getTime() : null;
}

/** "2016-03-22T05:10:40", or null when the year does not fit in four digits. */
function isoOf(time: number) {
  const date = new Date(time);
  if (!Number.isFinite(time) || date.getUTCFullYear() < 1 || date.getUTCFullYear() > 9999) return null;
  return date.toISOString().slice(0, 19);
}

/** Shown as written in the file, without moving it to the visitor's time zone. */
export function formatTaken(taken: string | number, lang: string) {
  const time = typeof taken === 'number' ? taken : parseTaken(taken);
  if (time === null) return String(taken);
  return new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(time);
}

/** A HEIC file has no room to add a date, so it needs one already. */
export const canSetDate = (bytes: Uint8Array) =>
  isJpeg(bytes) || (isHeif(bytes) && readDetails(bytes)?.taken?.length === 19);

/** A copy of a JPEG or HEIC photo with another date. The compressed picture is copied byte for byte. */
export function withDate(bytes: Uint8Array, time: number): Uint8Array<ArrayBuffer> {
  const iso = isoOf(time);
  if (!iso) throw new Error('Date out of range');
  const result = isHeif(bytes) ? datedHeif(bytes, iso) : datedJpeg(bytes, iso);
  // Read the copy back rather than trust the steps before.
  const [before, after] = [readDetails(bytes), readDetails(result)];
  if (parseTaken(after?.taken) !== time) throw new Error('Date not saved');
  if (JSON.stringify(before?.location) !== JSON.stringify(after?.location) || before?.camera !== after?.camera) {
    throw new Error('Other details changed');
  }
  return result;
}

const exifText = (iso: string) => new TextEncoder().encode(iso.replaceAll('-', ':').replace('T', ' ') + '\0');

/** Writes over the dates that are there. False when the main one is missing. */
function overwrite(tiff: Tiff, iso: string) {
  const exif = tiff.child(tiff.first(), TAG.exif);
  let done = false;
  for (const entry of exif?.entries ?? []) {
    if ((entry.tag !== TAG.taken && entry.tag !== TAG.digitized) || entry.type !== 2 || entry.count !== 20) continue;
    if (entry.valueAt + 20 > tiff.bytes.length) throw new Error('Damaged details');
    tiff.bytes.set(exifText(iso), entry.valueAt);
    done ||= entry.tag === TAG.taken;
  }
  return done;
}

const EXIF_VERSION = 0x9000;
const EMPTY_TIFF = new Uint8Array([0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0]);

/**
 * Adds a date to a TIFF block that has none. The two lists of details that change are written again after the end, so
 * everything the other details point to stays where it is.
 */
function withAddedDate(block: Uint8Array, iso: string) {
  const old = new Tiff(block);
  const main = old.first();
  const exif = old.child(main, TAG.exif);
  const start = block.length + (block.length % 2);
  const bytes = new Uint8Array(start + 20 + 512 + ((exif?.entries.length ?? 0) + main.entries.length) * 12);
  bytes.set(block);
  bytes.set(exifText(iso), start);
  const tiff = new Tiff(bytes);
  let end = start + 20;

  function entry(tag: number, type: number, count: number, value: number | Uint8Array) {
    const raw = new Uint8Array(12);
    const view = new DataView(raw.buffer);
    view.setUint16(0, tag, tiff.little);
    view.setUint16(2, type, tiff.little);
    view.setUint32(4, count, tiff.little);
    if (typeof value === 'number') view.setUint32(8, value, tiff.little);
    else raw.set(value, 8);
    return { tag, raw };
  }
  /** Writes a directory at the end, with entries added or replaced, and returns where it is. */
  function write(from: Directory | undefined, added: ReturnType<typeof entry>[]) {
    const kept = (from?.entries ?? [])
      .filter((old) => !added.some((e) => e.tag === old.tag))
      .map((old) => ({ tag: old.tag, raw: block.slice(old.at, old.at + 12) }));
    // Entries must be in the order of their tags.
    const entries = [...kept, ...added].sort((a, b) => a.tag - b.tag);
    const at = end;
    tiff.view.setUint16(at, entries.length, tiff.little);
    entries.forEach((e, i) => bytes.set(e.raw, at + 2 + i * 12));
    const next = from ? old.u32(from.at + 2 + from.entries.length * 12) : 0;
    end = at + 2 + entries.length * 12 + 4;
    tiff.view.setUint32(end - 4, next, tiff.little);
    return at;
  }
  const version = exif?.entries.some((e) => e.tag === EXIF_VERSION) ? [] : [entry(EXIF_VERSION, 7, 4, new TextEncoder().encode('0232'))];
  const exifAt = write(exif, [...version, entry(TAG.taken, 2, 20, start)]);
  const mainAt = write(main, [entry(TAG.exif, 4, 1, exifAt)]);
  tiff.view.setUint32(4, mainAt, tiff.little);
  return bytes.slice(0, end);
}

/** The names under which XMP notes repeat the date a photo was taken. */
const XMP_DATE =
  /((?:exif:DateTimeOriginal|exif:DateTimeDigitized|photoshop:DateCreated|xmp:CreateDate)(?:\s*=\s*["']|\s*>\s*))(\d{4}[-\d:T.]*)/g;

/** Changes the dates in XMP notes where they are, keeping their length and any time zone. */
function redateNotes(bytes: Uint8Array, from: number, to: number, iso: string) {
  // One character for each byte, so positions in the text are positions in the file.
  let text = '';
  for (let i = from; i < to; i += 8192) text += String.fromCharCode(...bytes.subarray(i, Math.min(to, i + 8192)));
  for (const match of text.matchAll(XMP_DATE)) {
    const at = from + match.index + match[1].length;
    bytes.set(new TextEncoder().encode(iso.slice(0, match[2].length)), at);
  }
}

/** Changes the date and time in IPTC captions, stored as "20160322" and "051040+0900". */
function redateCaptions(bytes: Uint8Array, from: number, to: number, iso: string) {
  const digits = iso.replace(/\D/g, '');
  for (let at = from; at + 13 <= to; at++) {
    if (bytes[at] !== 0x1c || bytes[at + 1] !== 2 || bytes[at + 3] !== 0) continue;
    const [kind, length] = [bytes[at + 2], bytes[at + 4]];
    if (kind === 55 && length === 8) bytes.set(new TextEncoder().encode(digits.slice(0, 8)), at + 5);
    if (kind === 60 && length === 11) bytes.set(new TextEncoder().encode(digits.slice(8)), at + 5);
  }
}

function datedHeif(bytes: Uint8Array, iso: string) {
  const result = new Uint8Array(bytes);
  for (const item of readHeif(result).items) {
    if (item.kind === 'exif') overwrite(new Tiff(result.subarray(tiffStart(result, item), item.end)), iso);
    else redateNotes(result, item.start, item.end, iso);
  }
  return result;
}

function datedJpeg(bytes: Uint8Array, iso: string) {
  const copy = new Uint8Array(bytes);
  const { segments } = readJpeg(copy);
  for (const { marker, start, end } of segments) {
    if (marker === 0xe1 && startsWith(copy, start + 4, 'http://ns.adobe.com/')) redateNotes(copy, start + 4, end, iso);
    if (marker === 0xed) redateCaptions(copy, start + 4, end, iso);
  }
  const exif = segments.find((segment) => isExif(copy, segment));
  if (exif && overwrite(new Tiff(copy.subarray(exif.start + 10, exif.end)), iso)) return copy;

  const block = withAddedDate(exif ? copy.slice(exif.start + 10, exif.end) : EMPTY_TIFF, iso);
  const length = block.length + 8;
  if (length > 0xffff) throw new Error('No room for a date');
  // A new block goes after the JFIF header, which wants to be first.
  const first = segments[0]?.marker === 0xe0 ? segments[0].end : 2;
  const [from, to] = exif ? [exif.start, exif.end] : [first, first];
  const result = new Uint8Array(from + 10 + block.length + copy.length - to);
  result.set(copy.subarray(0, from));
  result.set([0xff, 0xe1, length >> 8, length & 255, 0x45, 0x78, 0x69, 0x66, 0, 0], from);
  result.set(block, from + 10);
  result.set(copy.subarray(to), from + 10 + block.length);
  return result;
}
