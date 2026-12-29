/** Finds the metadata inside HEIC and AVIF files (the HEIF container, ISO 23008-12), without touching the picture. */

type Box = { type: string; start: number; body: number; end: number };
export type HeifItem = { kind: 'exif' | 'text'; start: number; end: number };

const viewOf = (bytes: Uint8Array) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
const fourCC = (bytes: Uint8Array, at: number) => String.fromCharCode(...bytes.subarray(at, at + 4));

export const isHeif = (bytes: Uint8Array) =>
  fourCC(bytes, 4) === 'ftyp' && /^(hei[cxms]|hev[cxms]|mif[12]|avif)$/.test(fourCC(bytes, 8));

function boxes(bytes: Uint8Array, from: number, to: number): Box[] {
  const view = viewOf(bytes);
  const found: Box[] = [];
  for (let at = from; at < to; ) {
    let size = view.getUint32(at);
    let body = at + 8;
    if (size === 1) {
      size = Number(view.getBigUint64(at + 8));
      body += 8;
    } else if (size === 0) size = to - at;
    if (size < body - at || at + size > to) throw new Error('Damaged HEIF');
    found.push({ type: fourCC(bytes, at + 4), start: at, body, end: at + size });
    at += size;
  }
  return found;
}

/** The top-level boxes, and where each Exif and text (XMP) item is stored in the file. */
export function readHeif(bytes: Uint8Array): { top: Box[]; items: HeifItem[] } {
  if (!isHeif(bytes)) throw new Error('Not HEIF');
  const view = viewOf(bytes);
  const top = boxes(bytes, 0, bytes.length);
  const meta = top.find((box) => box.type === 'meta');
  if (!meta) throw new Error('No meta box');
  const inner = boxes(bytes, meta.body + 4, meta.end);
  const infos = inner.find((box) => box.type === 'iinf');
  const places = inner.find((box) => box.type === 'iloc');
  if (!infos || !places) throw new Error('No items');

  const kinds = new Map<number, HeifItem['kind']>();
  for (const info of boxes(bytes, infos.body + (bytes[infos.body] === 0 ? 6 : 8), infos.end)) {
    const version = bytes[info.body];
    if (info.type !== 'infe' || version < 2) throw new Error('Unknown item info');
    const id = version === 2 ? view.getUint16(info.body + 4) : view.getUint32(info.body + 4);
    const type = fourCC(bytes, info.body + (version === 2 ? 8 : 10));
    if (type === 'Exif') kinds.set(id, 'exif');
    if (type === 'mime' || type === 'uri ') kinds.set(id, 'text');
  }

  let at = places.body;
  const version = bytes[at];
  const sizes = view.getUint16(at + 4);
  const [offsetSize, lengthSize, baseSize, indexSize] = [sizes >> 12, (sizes >> 8) & 15, (sizes >> 4) & 15, version ? sizes & 15 : 0];
  at += 6;
  const read = (size: number) => {
    if (![0, 2, 4, 8].includes(size)) throw new Error('Unknown item size');
    const value = size === 8 ? Number(view.getBigUint64(at)) : size === 4 ? view.getUint32(at) : size === 2 ? view.getUint16(at) : 0;
    at += size;
    return value;
  };
  const items: HeifItem[] = [];
  const count = read(version < 2 ? 2 : 4);
  for (let i = 0; i < count; i++) {
    const id = read(version < 2 ? 2 : 4);
    const method = version ? read(2) & 15 : 0;
    const reference = read(2);
    const base = read(baseSize);
    const extents = read(2);
    const kind = kinds.get(id);
    for (let j = 0; j < extents; j++) {
      read(indexSize);
      const offset = read(offsetSize);
      const length = read(lengthSize);
      if (!kind) continue;
      const data = method === 1 ? inner.find((box) => box.type === 'idat') : undefined;
      if (reference || method > 1 || extents > 1 || (method === 1 && !data)) throw new Error('Unknown item storage');
      const start = (data?.body ?? 0) + base + offset;
      const end = length ? start + length : (data?.end ?? bytes.length);
      if (end > bytes.length) throw new Error('Damaged HEIF');
      items.push({ kind, start, end });
    }
    if (kind) kinds.delete(id);
  }
  if (kinds.size) throw new Error('Item without data');
  return { top, items };
}

/** The camera details inside an Exif item: after a 4-byte offset and, usually, "Exif\0\0". */
export function tiffStart(bytes: Uint8Array, item: HeifItem) {
  return item.start + 4 + viewOf(bytes).getUint32(item.start);
}
