/** Small previews of photos on this device, kept light enough for a phone: one full-size picture at a time. */

export function makeCanvas(width: number, height: number) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  const context = element.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No canvas');
  context.imageSmoothingQuality = 'high';
  return { element, context };
}

/** Gives the memory back now. Safari counts canvases that are waiting to be collected against a fixed limit. */
export function releaseCanvas(element: HTMLCanvasElement) {
  element.width = 0;
  element.height = 0;
}

/** The photo drawn with its long edge at `size`, on white. Throws when the browser can't open the file. */
export async function drawPreview(file: File, size: number) {
  const url = URL.createObjectURL(file);
  const image = new Image();
  try {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Unreadable'));
      image.src = url;
    });
    const { naturalWidth: width, naturalHeight: height } = image;
    if (!width || !height) throw new Error('Unreadable');
    const scale = size / Math.max(width, height);
    const preview = makeCanvas(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)));
    // Transparent pictures compare as they look on a white page.
    preview.context.fillStyle = '#fff';
    preview.context.fillRect(0, 0, preview.element.width, preview.element.height);
    preview.context.drawImage(image, 0, 0, preview.element.width, preview.element.height);
    return { ...preview, width, height };
  } finally {
    image.removeAttribute('src');
    URL.revokeObjectURL(url);
  }
}

export async function toThumbnail(element: HTMLCanvasElement) {
  const blob = await new Promise<Blob | null>((resolve) => element.toBlob(resolve, 'image/jpeg', 0.8));
  if (!blob) throw new Error('Unreadable');
  return URL.createObjectURL(blob);
}
