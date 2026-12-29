/** Finds photos that look alike. Pure functions, so the page and the tests share them. */

export type Signature = {
  /** 16 × 16 brightness, blurred a little so a small shift between two shots does not matter. */
  gray: number[];
  /** Average red, green and blue in a 4 × 4 grid. */
  color: number[];
};

export type Strictness = 'close' | 'loose';

/** `shape` is the lowest correlation of the brightness grids, `color` the largest average color difference (0–255). */
const LIMITS: Record<Strictness, { shape: number; color: number }> = {
  close: { shape: 0.93, color: 28 },
  loose: { shape: 0.8, color: 45 },
};

const GRID = 16;
const COLOR_GRID = 4;
/** The edge of the square canvas a signature is read from. */
export const SIGNATURE_SIZE = 32;

/** `pixels` is RGBA for a SIGNATURE_SIZE × SIGNATURE_SIZE picture. */
export function signature(pixels: ArrayLike<number>): Signature {
  const cells = new Array<number>(GRID * GRID).fill(0);
  const color = new Array<number>(COLOR_GRID * COLOR_GRID * 3).fill(0);
  const perCell = (SIGNATURE_SIZE / GRID) ** 2;
  const perColor = (SIGNATURE_SIZE / COLOR_GRID) ** 2;
  for (let y = 0; y < SIGNATURE_SIZE; y++) {
    for (let x = 0; x < SIGNATURE_SIZE; x++) {
      const at = (y * SIGNATURE_SIZE + x) * 4;
      const [r, g, b] = [pixels[at], pixels[at + 1], pixels[at + 2]];
      const cell = Math.floor((y * GRID) / SIGNATURE_SIZE) * GRID + Math.floor((x * GRID) / SIGNATURE_SIZE);
      cells[cell] += (0.299 * r + 0.587 * g + 0.114 * b) / perCell;
      const block =
        (Math.floor((y * COLOR_GRID) / SIGNATURE_SIZE) * COLOR_GRID + Math.floor((x * COLOR_GRID) / SIGNATURE_SIZE)) * 3;
      color[block] += r / perColor;
      color[block + 1] += g / perColor;
      color[block + 2] += b / perColor;
    }
  }
  const gray = cells.map((_, i) => {
    const [row, column] = [Math.floor(i / GRID), i % GRID];
    let sum = 0;
    let count = 0;
    for (let y = Math.max(0, row - 1); y <= Math.min(GRID - 1, row + 1); y++) {
      for (let x = Math.max(0, column - 1); x <= Math.min(GRID - 1, column + 1); x++) {
        sum += cells[y * GRID + x];
        count++;
      }
    }
    return sum / count;
  });
  return { gray, color };
}

function correlation(a: number[], b: number[]) {
  const mean = (v: number[]) => v.reduce((sum, n) => sum + n, 0) / v.length;
  const [ma, mb] = [mean(a), mean(b)];
  let ab = 0;
  let aa = 0;
  let bb = 0;
  for (let i = 0; i < a.length; i++) {
    const [da, db] = [a[i] - ma, b[i] - mb];
    ab += da * db;
    aa += da * da;
    bb += db * db;
  }
  // Two nearly flat pictures (a wall, a white page) have no shape to compare; only the color decides.
  const flat = 4 * a.length;
  if (aa < flat && bb < flat) return 1;
  if (aa < flat || bb < flat) return 0;
  return ab / Math.sqrt(aa * bb);
}

/** The same square grid turned a quarter clockwise. `channels` values belong to each cell. */
function quarterTurn(grid: number[], edge: number, channels: number) {
  const turned = new Array<number>(grid.length);
  for (let y = 0; y < edge; y++) {
    for (let x = 0; x < edge; x++) {
      for (let c = 0; c < channels; c++) {
        turned[(x * edge + (edge - 1 - y)) * channels + c] = grid[(y * edge + x) * channels + c];
      }
    }
  }
  return turned;
}

function colorDifference(a: Signature, b: Signature) {
  let sum = 0;
  for (let i = 0; i < a.color.length; i++) sum += Math.abs(a.color[i] - b.color[i]);
  return sum / a.color.length;
}

/** The colors are compared first: that is quick, and it settles most pairs. */
function within(a: Signature, b: Signature, limit: (typeof LIMITS)[Strictness]) {
  return colorDifference(a, b) <= limit.color && correlation(a.gray, b.gray) >= limit.shape;
}

/** The three sideways versions of a signature, worked out once for each photo. */
const turns = new WeakMap<Signature, Signature[]>();
function turned(signature: Signature) {
  let versions = turns.get(signature);
  if (!versions) {
    versions = [];
    let last = signature;
    for (let i = 0; i < 3; i++) {
      last = { gray: quarterTurn(last.gray, GRID, 1), color: quarterTurn(last.color, COLOR_GRID, 3) };
      versions.push(last);
    }
    turns.set(signature, versions);
  }
  return versions;
}

export function looksAlike(a: Signature, b: Signature, strictness: Strictness) {
  if (within(a, b, LIMITS[strictness])) return true;
  // A copy saved sideways. Always the strict limits: three more tries would let too many strangers through.
  return turned(b).some((version) => within(a, version, LIMITS.close));
}

/**
 * Groups of two or more, in the order the photos came. A photo joins a group when it looks like at least half of it,
 * so one in-between shot does not chain two different scenes together.
 */
export function groupSimilar<T extends { signature: Signature; hash: string }>(photos: T[], strictness: Strictness): T[][] {
  const groups: T[][] = [];
  for (const photo of photos) {
    const home = groups.find((group) => {
      const alike = group.filter((other) => other.hash === photo.hash || looksAlike(other.signature, photo.signature, strictness));
      return alike.length * 2 >= group.length;
    });
    if (home) home.push(photo);
    else groups.push([photo]);
  }
  return groups.filter((group) => group.length > 1);
}

function variance(values: ArrayLike<number>) {
  let sum = 0;
  let squares = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    squares += values[i] * values[i];
  }
  return values.length ? squares / values.length - (sum / values.length) ** 2 : 0;
}

/**
 * How much fine detail a grayscale picture has, relative to its contrast so a brightened copy does not win.
 * Only comparable between shots of the same scene at the same size.
 */
export function sharpness(gray: ArrayLike<number>, width: number, height: number) {
  const edges: number[] = [];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      edges.push(4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - width] - gray[i + width]);
    }
  }
  return variance(edges) / Math.max(variance(gray), 1);
}

/** The photo to keep: the most pixels, then the sharpest, then the larger file. */
export function suggestedKeep<T extends { width: number; height: number; sharpness: number; bytes: number }>(group: T[]): T {
  return [...group].sort(
    (a, b) => b.width * b.height - a.width * a.height || b.sharpness - a.sharpness || b.bytes - a.bytes,
  )[0];
}
