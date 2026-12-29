'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { FinderUi as Ui } from './finder';
import {
  SIGNATURE_SIZE,
  groupSimilar,
  sharpness,
  signature,
  suggestedKeep,
  type Signature,
  type Strictness,
} from './similar-photos';
import { fill } from './site';

/** Also stated in the page's questions. */
const MAX_PHOTOS = 500;
type Photo = {
  id: number;
  name: string;
  bytes: number;
  width: number;
  height: number;
  thumbnail: string;
  hash: string;
  signature: Signature;
  sharpness: number;
};

const SAMPLES = ['temple-1', 'temple-2', 'deer-1', 'deer-2', 'blossoms', 'fuji'];
/** The long edge used for the thumbnail and for measuring detail, so photos of any size compare fairly. */
const PREVIEW = 480;

function canvas(width: number, height: number) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  const context = element.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No canvas');
  context.imageSmoothingQuality = 'high';
  return { element, context };
}

/** Reads one photo in the browser. Nothing here touches the network. */
async function readPhoto(file: File, id: number): Promise<Photo> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Unreadable'));
      image.src = url;
    });
    const { naturalWidth: width, naturalHeight: height } = image;
    if (!width || !height) throw new Error('Unreadable');
    const scale = PREVIEW / Math.max(width, height);
    const preview = canvas(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)));
    // Transparent pictures compare as they look on a white page.
    preview.context.fillStyle = '#fff';
    preview.context.fillRect(0, 0, preview.element.width, preview.element.height);
    preview.context.drawImage(image, 0, 0, preview.element.width, preview.element.height);
    const { data } = preview.context.getImageData(0, 0, preview.element.width, preview.element.height);
    const gray = new Float32Array(data.length / 4);
    for (let i = 0; i < gray.length; i++) gray[i] = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];

    // Halve twice on the way down: browsers skip pixels when they shrink a picture a lot in one go.
    let step = preview.element;
    for (const size of [SIGNATURE_SIZE * 4, SIGNATURE_SIZE * 2, SIGNATURE_SIZE]) {
      const next = canvas(size, size);
      next.context.drawImage(step, 0, 0, size, size);
      step = next.element;
    }
    const small = step.getContext('2d')!.getImageData(0, 0, SIGNATURE_SIZE, SIGNATURE_SIZE).data;

    const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    const thumbnail = await new Promise<Blob | null>((resolve) => preview.element.toBlob(resolve, 'image/jpeg', 0.8));
    if (!thumbnail) throw new Error('Unreadable');
    return {
      id,
      name: file.name,
      bytes: file.size,
      width,
      height,
      thumbnail: URL.createObjectURL(thumbnail),
      hash: Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join(''),
      signature: signature(small),
      sharpness: sharpness(gray, preview.element.width, preview.element.height),
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function SimilarPhotoFinder({ ui, lang }: { ui: Ui; lang: string }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [unreadable, setUnreadable] = useState<string[]>([]);
  const [truncated, setTruncated] = useState(false);
  const [strictness, setStrictness] = useState<Strictness>('close');
  /** Only what the visitor changed; everything else follows the suggestion. */
  const [choices, setChoices] = useState<Record<number, boolean>>({});
  const [copyStatus, setCopyStatus] = useState('');
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const run = useRef(0);
  const thumbnails = useRef<string[]>([]);

  function releaseThumbnails() {
    thumbnails.current.forEach((url) => URL.revokeObjectURL(url));
    thumbnails.current = [];
  }
  useEffect(
    () => () => {
      run.current++;
      releaseThumbnails();
    },
    [],
  );

  const groups = useMemo(
    () =>
      groupSimilar(photos, strictness).map((group) => {
        const best = suggestedKeep(group);
        return { best, photos: group };
      }),
    [photos, strictness],
  );
  const isKept = (photo: Photo, best: Photo) => choices[photo.id] ?? photo === best;
  const rest = groups.flatMap((group) => group.photos.filter((photo) => !isKept(photo, group.best)));

  function size(bytes: number) {
    const [value, unit] = bytes >= 1e9 ? [bytes / 1e9, 'gigabyte'] : bytes >= 1e6 ? [bytes / 1e6, 'megabyte'] : [bytes / 1e3, 'kilobyte'];
    return new Intl.NumberFormat(lang, { style: 'unit', unit, maximumFractionDigits: 1 }).format(value);
  }

  async function check(files: File[]) {
    if (!files.length) return;
    const current = ++run.current;
    releaseThumbnails();
    setPhotos([]);
    setChoices({});
    setUnreadable([]);
    setCopyStatus('');
    setTruncated(files.length > MAX_PHOTOS);
    const batch = files.slice(0, MAX_PHOTOS);
    const read: Photo[] = [];
    const failed: string[] = [];
    for (const [i, file] of batch.entries()) {
      setProgress({ done: i + 1, total: batch.length });
      try {
        const photo = await readPhoto(file, i);
        if (run.current !== current) {
          URL.revokeObjectURL(photo.thumbnail);
          return;
        }
        thumbnails.current.push(photo.thumbnail);
        read.push(photo);
      } catch {
        if (run.current !== current) return;
        failed.push(file.name);
      }
    }
    setPhotos(read);
    setUnreadable(failed);
    setProgress(null);
  }

  async function trySamples() {
    const current = ++run.current;
    try {
      const files = await Promise.all(
        SAMPLES.map(async (name) => {
          const response = await fetch(`/photoagent/finder/${name}.jpg`);
          if (!response.ok) throw new Error(name);
          return new File([await response.blob()], `${name}.jpg`, { type: 'image/jpeg' });
        }),
      );
      if (run.current === current) await check(files);
    } catch {
      if (run.current === current) setUnreadable(SAMPLES.map((name) => `${name}.jpg`));
    }
  }

  async function copyNames() {
    try {
      await navigator.clipboard.writeText(rest.map((photo) => photo.name).join('\n'));
      setCopyStatus(fill(ui.copied, { n: rest.length }));
    } catch {
      setCopyStatus(ui.copyFailed);
    }
  }

  return (
    <div>
      <div
        className={`pa-clay flex flex-col items-start gap-3 p-6 ${dragging ? 'outline-2 outline-(--pa-accent)' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          check(Array.from(event.dataTransfer.files));
        }}
      >
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            check(Array.from(event.target.files ?? []));
            // So choosing the same photos again still counts as a change.
            event.target.value = '';
          }}
        />
        <button type="button" className="pa-btn-primary" onClick={() => input.current?.click()}>
          {ui.choose}
        </button>
        <p className="text-sm text-(--pa-secondary)">{fill(ui.drop, { max: MAX_PHOTOS })}</p>
        <button type="button" className="pa-btn-secondary" onClick={trySamples}>
          {ui.sample}
        </button>
        <p className="text-sm text-(--pa-secondary)">{ui.sampleNote}</p>
      </div>

      <div aria-live="polite" className="mt-5 space-y-2">
        {progress && <p>{fill(ui.checking, progress)}</p>}
        {photos.length > 0 && (
          <p className="font-semibold text-(--pa-title)" data-summary>
            {groups.length
              ? fill(ui.summary, {
                  groups: groups.length,
                  total: photos.length,
                  size: size(rest.reduce((sum, photo) => sum + photo.bytes, 0)),
                })
              : fill(ui.nothing, { total: photos.length })}
          </p>
        )}
        {truncated && <p>{fill(ui.tooMany, { max: MAX_PHOTOS })}</p>}
        {unreadable.length > 0 && (
          <p className="break-words">{fill(ui.unreadable, { n: unreadable.length, names: unreadable.join(', ') })}</p>
        )}
      </div>

      {photos.length > 0 && (
        <fieldset className="mt-5 flex flex-wrap items-center gap-2">
          <legend className="mb-2 text-sm text-(--pa-secondary)">{ui.strictness}</legend>
          {(['close', 'loose'] as const).map((value) => (
            <button
              key={value}
              type="button"
              className="pa-chip"
              aria-pressed={strictness === value}
              onClick={() => {
                setStrictness(value);
                setCopyStatus('');
              }}
            >
              {ui[value]}
            </button>
          ))}
        </fieldset>
      )}

      {groups.map(({ best, photos: group }, i) => (
        <section key={group[0].id} className="mt-8" data-group>
          <h2 className="font-bold text-(--pa-title)">{fill(ui.group, { n: i + 1 })}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {group.map((photo) => (
              <li key={photo.id} className="pa-clay overflow-hidden">
                <label className="block cursor-pointer">
                  {/* A blob made on this device: next/image has nothing to optimize. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.thumbnail} alt={photo.name} className="aspect-square w-full object-contain" />
                  <span className="block space-y-1 p-3 text-sm">
                    <span className="flex items-center gap-2 font-semibold text-(--pa-title)">
                      <input
                        type="checkbox"
                        className="size-5 accent-(--pa-accent-fill)"
                        checked={isKept(photo, best)}
                        onChange={(event) => {
                          const keep = event.target.checked;
                          setChoices((all) => ({ ...all, [photo.id]: keep }));
                          setCopyStatus('');
                        }}
                      />
                      {ui.keep}
                      {photo === best && <span className="font-normal text-(--pa-accent-text)">{ui.suggested}</span>}
                    </span>
                    <span className="block truncate" title={photo.name}>
                      {photo.name}
                    </span>
                    <span className="block text-(--pa-secondary)">
                      {photo.width} × {photo.height} · {size(photo.bytes)}
                    </span>
                    {group.some((other) => other !== photo && other.hash === photo.hash) && (
                      <span className="block text-(--pa-secondary)">{ui.identical}</span>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {groups.length > 0 && (
        <div className="mt-6">
          <button type="button" className="pa-btn-secondary" onClick={copyNames} disabled={!rest.length}>
            {ui.copy}
          </button>
          <p role="status" className="text-sm">
            {copyStatus}
          </p>
          <p className="mt-2 text-sm text-(--pa-secondary)">{ui.reminder}</p>
        </div>
      )}
    </div>
  );
}
