'use client';

import { useEffect, useRef, useState } from 'react';
import { drawPreview, releaseCanvas, toThumbnail } from './photo-preview';

/** What the tools that change photo files share: reading, small previews and saving. */

/** Also stated in the pages' questions. */
export const MAX_FILES = 100;
export const SAMPLE = 'sample-with-location.jpg';
const PREVIEW = 240;

export const readBytes = async (file: File) => new Uint8Array(await file.arrayBuffer());

export async function readSample() {
  const response = await fetch(`/photoagent/finder/${SAMPLE}`).catch(() => null);
  return response?.ok ? [new File([await response.blob()], SAMPLE, { type: 'image/jpeg' })] : [];
}

/** The changed photo as a file, named after the original. */
export function copyOf(file: File, bytes: Uint8Array<ArrayBuffer>, suffix: string) {
  const [, name, extension] = file.name.match(/^(.*?)(\.[^.]*)?$/)!;
  return new File([bytes], `${name}-${suffix}${extension ?? ''}`, { type: file.type || 'image/heic' });
}

/** On a phone the share sheet can save straight to the photo library; elsewhere the files are downloaded. */
export async function saveFiles(files: File[]) {
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      // Sharing was refused: download instead.
    }
  }
  for (const [i, file] of files.entries()) {
    // Browsers drop some of the downloads when many start at once.
    if (i) await new Promise((resolve) => setTimeout(resolve, 300));
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
}

/** Small pictures by photo id, made one by one so the results don't have to wait for them. */
export function usePreviews() {
  const [previews, setPreviews] = useState<Record<number, string>>({});
  const run = useRef(0);
  const urls = useRef<string[]>([]);

  function clear() {
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
  }
  useEffect(
    () => () => {
      run.current++;
      clear();
    },
    [],
  );

  async function show(photos: { id: number; file: File }[]) {
    const current = ++run.current;
    clear();
    setPreviews({});
    for (const { id, file } of photos) {
      try {
        const { element } = await drawPreview(file, PREVIEW);
        const url = await toThumbnail(element).finally(() => releaseCanvas(element));
        if (run.current !== current) {
          URL.revokeObjectURL(url);
          return;
        }
        urls.current.push(url);
        setPreviews((all) => ({ ...all, [id]: url }));
      } catch {
        // This browser can't show the format: the space stays empty.
      }
      if (run.current !== current) return;
    }
  }
  return { previews, show };
}
