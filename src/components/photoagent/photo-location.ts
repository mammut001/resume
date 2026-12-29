import { isHeif, readHeif, tiffStart } from './heif.ts';

/** Reads and removes the location saved in a photo file. Pure functions on bytes, shared by the page and the tests. */

export type PhotoDetails = {
  /** Decimal degrees, or null when the file has no usable location. */
  location: { latitude: number; longitude: number } | null;
  /** As saved by the camera, for example "2016:03:22 05:10:40". */
  taken: string | null;
  camera: string | null;
};

export type Entry = { at: number; tag: number; type: number; count: number; valueAt: number; bytes: number };
export type Directory = { at: number; entries: Entry[] };

export const TAG = {
  make: 0x010f,
  model: 0x0110,
  orientation: 0x0112,
  exif: 0x8769,
  gps: 0x8825,
  taken: 0x9003,
  digitized: 0x9004,
  makerNote: 0x927c,
} as const;
const TYPE_BYTES: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };

/** A view of a TIFF block, the format camera details are stored in. */
export class Tiff {
  readonly bytes: Uint8Array;
  readonly view: DataView;
  readonly little: boolean;

  constructor(bytes: Uint8Array) {
    this.bytes = bytes;
    this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const order = this.view.getUint16(0);
    if (order !== 0x4949 && order !== 0x4d4d) throw new Error('Not TIFF');
    this.little = order === 0x4949;
    if (this.u16(2) !== 42) throw new Error('Not TIFF');
  }
  u16(at: number) {
    return this.view.getUint16(at, this.little);
  }
  u32(at: number) {
    return this.view.getUint32(at, this.little);
  }
  directory(at: number): Directory {
    const entries: Entry[] = [];
    const count = this.u16(at);
    for (let i = 0; i < count; i++) {
      const entry = at + 2 + i * 12;
      const type = this.u16(entry + 2);
      const items = this.u32(entry + 4);
      const bytes = (TYPE_BYTES[type] ?? 1) * items;
      entries.push({ at: entry, tag: this.u16(entry), type, count: items, valueAt: bytes > 4 ? this.u32(entry + 8) : entry + 8, bytes });
    }
    return { at, entries };
  }
  first() {
    return this.directory(this.u32(4));
  }
  child(parent: Directory, tag: number) {
    const entry = parent.entries.find((e) => e.tag === tag);
    return entry && this.directory(this.u32(entry.at + 8));
  }
  text(directory: Directory | undefined, tag: number) {
    const entry = directory?.entries.find((e) => e.tag === tag);
    if (!entry || entry.type !== 2) return null;
    const raw = this.bytes.subarray(entry.valueAt, entry.valueAt + entry.bytes);
    return new TextDecoder().decode(raw).replace(/\0[\s\S]*$/, '').trim() || null;
  }
  degrees(gps: Directory, refTag: number, valueTag: number) {
    const entry = gps.entries.find((e) => e.tag === valueTag);
    if (!entry || entry.type !== 5 || entry.count < 3) return null;
    const [d, m, s] = [0, 1, 2].map((i) => {
      const [top, bottom] = [this.u32(entry.valueAt + i * 8), this.u32(entry.valueAt + i * 8 + 4)];
      return bottom ? top / bottom : top ? NaN : 0;
    });
    const value = d + m / 60 + s / 3600;
    const ref = this.text(gps, refTag);
    return Number.isFinite(value) ? (ref === 'S' || ref === 'W' ? -value : value) : null;
  }
  blank(from: number, length: number) {
    if (from + length > this.bytes.length) throw new Error('Damaged details');
    this.bytes.fill(0, from, from + length);
  }
  /** Blanks a whole directory and everything it points to. */
  erase(directory: Directory) {
    for (const entry of directory.entries) if (entry.bytes > 4) this.blank(entry.valueAt, entry.bytes);
    this.blank(directory.at, 2 + directory.entries.length * 12);
  }
  /** Takes an entry out of its directory and blanks what it pointed to. */
  remove(at: number, tag: number) {
    const directory = this.directory(at);
    const entry = directory.entries.find((e) => e.tag === tag);
    if (!entry) return;
    if (entry.bytes > 4) this.blank(entry.valueAt, entry.bytes);
    // The entries, then the 4-byte offset of the next directory.
    const end = at + 2 + directory.entries.length * 12 + 4;
    this.bytes.copyWithin(entry.at, entry.at + 12, end);
    this.bytes.fill(0, end - 12, end);
    this.view.setUint16(at, directory.entries.length - 1, this.little);
  }
}

function detailsOf(tiff: Tiff): PhotoDetails {
  const main = tiff.first();
  const gps = tiff.child(main, TAG.gps);
  const latitude = gps ? tiff.degrees(gps, 1, 2) : null;
  const longitude = gps ? tiff.degrees(gps, 3, 4) : null;
  const valid =
    latitude !== null && longitude !== null && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180 && (latitude !== 0 || longitude !== 0);
  const make = tiff.text(main, TAG.make);
  const model = tiff.text(main, TAG.model);
  return {
    location: valid ? { latitude, longitude } : null,
    taken: tiff.text(tiff.child(main, TAG.exif), TAG.taken),
    // Many cameras repeat the maker in the model name.
    camera: model && make && !model.toLowerCase().startsWith(make.toLowerCase()) ? `${make} ${model}` : (model ?? make),
  };
}

/**
 * Takes the location out of a TIFF block in place, and the maker's own block, which nobody outside can check.
 * `everything` leaves only which way up the picture is.
 */
function cleanTiff(tiff: Tiff, everything: boolean) {
  const main = tiff.first();
  const gps = tiff.child(main, TAG.gps);
  if (gps) tiff.erase(gps);
  const exif = tiff.child(main, TAG.exif);
  if (!everything) {
    if (exif) tiff.remove(exif.at, TAG.makerNote);
    tiff.remove(main.at, TAG.gps);
    return;
  }
  if (exif) tiff.erase(exif);
  // A second directory describes a small preview picture stored in the same block.
  const nextAt = main.at + 2 + main.entries.length * 12;
  const next = tiff.u32(nextAt);
  if (next) {
    const preview = tiff.directory(next);
    const [at, length] = [0x0201, 0x0202].map((tag) => preview.entries.find((e) => e.tag === tag));
    if (at && length) tiff.blank(tiff.u32(at.at + 8), tiff.u32(length.at + 8));
    tiff.erase(preview);
    tiff.blank(nextAt, 4);
  }
  for (const { tag } of main.entries) if (tag !== TAG.orientation) tiff.remove(main.at, tag);
}

type Segment = { marker: number; start: number; end: number };

export const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

/** The header segments of a JPEG, and where its first picture starts and ends. */
export function readJpeg(bytes: Uint8Array) {
  if (!isJpeg(bytes)) throw new Error('Not JPEG');
  const segments: Segment[] = [];
  let at = 2;
  let imageStart = 0;
  while (at + 4 <= bytes.length) {
    if (bytes[at] !== 0xff) throw new Error('Damaged JPEG');
    const marker = bytes[at + 1];
    if (marker === 0xff) {
      at++; // Padding before a marker.
      continue;
    }
    if (marker === 0xd9) {
      if (!imageStart) throw new Error('No picture');
      return { segments, imageStart, imageEnd: at + 2 };
    }
    const end = at + 2 + ((bytes[at + 2] << 8) | bytes[at + 3]);
    if (end > bytes.length) throw new Error('Damaged JPEG');
    if (!imageStart && marker === 0xda) imageStart = at;
    if (!imageStart) segments.push({ marker, start: at, end });
    at = end;
    if (marker === 0xda) {
      // Compressed data runs until a marker that is not an escaped FF or a restart.
      while (at + 1 < bytes.length && !(bytes[at] === 0xff && bytes[at + 1] !== 0 && !(bytes[at + 1] >= 0xd0 && bytes[at + 1] <= 0xd7))) at++;
    }
    if (at === bytes.length - 2 && bytes[at] === 0xff && bytes[at + 1] === 0xd9) return { segments, imageStart, imageEnd: at + 2 };
  }
  throw new Error('Damaged JPEG');
}

export function startsWith(bytes: Uint8Array, at: number, text: string) {
  for (let i = 0; i < text.length; i++) if (bytes[at + i] !== text.charCodeAt(i)) return false;
  return true;
}

export const isExif = (bytes: Uint8Array, s: Segment) => s.marker === 0xe1 && startsWith(bytes, s.start + 4, 'Exif\0\0');
const NOTHING: PhotoDetails = { location: null, taken: null, camera: null };

/**
 * What a photo file says about itself. Returns null when the format is not understood, which is not the same as
 * "no location". JPEG and HEIC are read in full; in other formats only a plain Exif block is found.
 */
export function readDetails(bytes: Uint8Array): PhotoDetails | null {
  try {
    if (isJpeg(bytes)) {
      const segment = readJpeg(bytes).segments.find((s) => isExif(bytes, s));
      return segment ? detailsOf(new Tiff(bytes.slice(segment.start + 10, segment.end))) : NOTHING;
    }
    if (isHeif(bytes)) {
      const found = readHeif(bytes)
        .items.filter((item) => item.kind === 'exif')
        .map((item) => detailsOf(new Tiff(bytes.slice(tiffStart(bytes, item), item.end))));
      return found.find((details) => details.location) ?? found[0] ?? NOTHING;
    }
    for (let at = bytes.indexOf(0x45); at >= 0 && at + 16 < bytes.length; at = bytes.indexOf(0x45, at + 1)) {
      if (startsWith(bytes, at, 'Exif\0\0') && (startsWith(bytes, at + 6, 'II*\0') || startsWith(bytes, at + 6, 'MM\0*'))) {
        return detailsOf(new Tiff(bytes.slice(at + 6, at + 6 + 0x20000)));
      }
    }
    return null;
  } catch {
    return null;
  }
}

/** Which way up the picture is, 1 (upright) when the block is missing or damaged. */
function orientationOf(block: Uint8Array) {
  try {
    const tiff = new Tiff(block);
    const entry = tiff.first().entries.find((e) => e.tag === TAG.orientation);
    return entry ? tiff.u16(entry.at + 8) : 1;
  } catch {
    return 1;
  }
}

/** An Exif segment that only says which way up the picture is. */
function orientationOnly(orientation: number) {
  return new Uint8Array([
    0xff, 0xe1, 0x00, 0x22, 0x45, 0x78, 0x69, 0x66, 0, 0, 0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 1,
    0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, orientation, 0, 0, 0, 0, 0, 0,
  ]);
}

export const canClean = (bytes: Uint8Array) => isJpeg(bytes) || isHeif(bytes);

/**
 * A copy of a JPEG or HEIC photo without its location. The compressed picture is copied byte for byte, so nothing is
 * lost in quality. `everything` also drops the date and camera, but keeps which way up the picture is.
 */
export function withoutLocation(bytes: Uint8Array, everything = false): Uint8Array<ArrayBuffer> {
  const result = isHeif(bytes) ? cleanHeif(bytes, everything) : cleanJpeg(bytes, everything);
  // Read the copy back rather than trust the steps before.
  const check = readDetails(result);
  if (!check || check.location) throw new Error('Location still there');
  return result;
}

const NO_NOTES = '<x:xmpmeta xmlns:x="adobe:ns:meta/"/>';
/** Notes in a HEIC file that can repeat the place, or with `everything` the date, camera or author. */
const PLACE = /gps|location|city|state|country|place/i;
const ANYTHING = /date|time|make|model|creator|artist|author|lens|serial|software|description|title|subject|person/i;

/**
 * In a HEIC file the details sit at fixed positions, so they are blanked where they are. Extra blocks after the
 * picture, such as the video of a motion photo, are blanked whole because they can hold a location too.
 */
function cleanHeif(bytes: Uint8Array, everything: boolean) {
  const result = new Uint8Array(bytes);
  const { top, items } = readHeif(result);
  for (const box of top) {
    if (box.type === 'moov') throw new Error('Image sequence');
    if (['ftyp', 'meta', 'mdat', 'free', 'skip'].includes(box.type)) continue;
    result.fill(0, box.body, box.end);
    result.set([0x66, 0x72, 0x65, 0x65], box.start + 4); // "free"
  }
  for (const item of items) {
    if (item.kind === 'exif') {
      cleanTiff(new Tiff(result.subarray(tiffStart(result, item), item.end)), everything);
      continue;
    }
    const text = new TextDecoder().decode(result.subarray(item.start, item.end));
    // Text that isn't plain XML, for example compressed, can't be checked, so it goes too.
    if (!text.includes('<') || PLACE.test(text) || (everything && ANYTHING.test(text))) {
      const length = item.end - item.start;
      result.set(new TextEncoder().encode(NO_NOTES.padEnd(length).slice(0, length)), item.start);
    }
  }
  return result;
}

/**
 * Only JPEG header blocks known to be safe are kept: anything else (XMP, IPTC, maker blocks, a second picture after
 * the first) can repeat the location.
 */
function cleanJpeg(bytes: Uint8Array, everything: boolean) {
  const { segments, imageStart, imageEnd } = readJpeg(bytes);
  const parts: Uint8Array[] = [bytes.subarray(0, 2)];
  let hasExif = false;
  for (const segment of segments) {
    const { marker, start, end } = segment;
    if (isExif(bytes, segment)) {
      if (hasExif) continue;
      hasExif = true;
      if (everything) {
        const orientation = orientationOf(bytes.slice(start + 10, end));
        if (orientation > 1 && orientation <= 8) parts.push(orientationOnly(orientation));
        continue;
      }
      const copy = bytes.slice(start, end);
      const tiff = new Tiff(copy.subarray(10));
      cleanTiff(tiff, false);
      parts.push(copy);
      continue;
    }
    const isApp = marker >= 0xe0 && marker <= 0xef;
    const isColorProfile = marker === 0xe2 && startsWith(bytes, start + 4, 'ICC_PROFILE\0');
    if ((isApp && marker !== 0xe0 && marker !== 0xee && !isColorProfile) || marker === 0xfe) continue;
    parts.push(bytes.subarray(start, end));
  }
  parts.push(bytes.subarray(imageStart, imageEnd));
  const result = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    result.set(part, at);
    at += part.length;
  }
  return result;
}
