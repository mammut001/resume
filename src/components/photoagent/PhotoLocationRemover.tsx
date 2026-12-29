'use client';

import { useEffect, useRef, useState } from 'react';
import type { LocationUi } from './location-tool';
import { canClean, readDetails, withoutLocation, type PhotoDetails } from './photo-location';
import { drawPreview, releaseCanvas, toThumbnail } from './photo-preview';
import { fill } from './site';

type Photo = { id: number; file: File; canSave: boolean; details: PhotoDetails | null };

/** Also stated in the page's questions. */
const MAX_FILES = 100;
const PREVIEW = 240;
const SAMPLE = 'sample-with-location.jpg';

const readBytes = async (file: File) => new Uint8Array(await file.arrayBuffer());

/** Cameras save "2016:03:22 05:10:40" with no time zone, so it is shown as written. */
function formatTaken(taken: string, lang: string) {
  const [, y, mo, d, h, mi] = taken.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/) ?? [];
  if (!y) return taken;
  const date = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi));
  return new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(date);
}

/** On a phone the share sheet can save straight to the photo library; elsewhere the files are downloaded. */
async function save(files: File[]) {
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

export default function PhotoLocationRemover({ ui, lang }: { ui: LocationUi; lang: string }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [previews, setPreviews] = useState<Record<number, string>>({});
  const [failed, setFailed] = useState<number[]>([]);
  const [everything, setEverything] = useState(false);
  const [truncated, setTruncated] = useState(false);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const run = useRef(0);
  const previewUrls = useRef<string[]>([]);

  function releasePreviews() {
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.current = [];
  }
  useEffect(
    () => () => {
      run.current++;
      releasePreviews();
    },
    [],
  );

  async function check(files: File[]) {
    if (!files.length) return;
    const current = ++run.current;
    const read: Photo[] = [];
    for (const [id, file] of files.slice(0, MAX_FILES).entries()) {
      const bytes = await readBytes(file).catch(() => new Uint8Array());
      if (run.current !== current) return;
      read.push({ id, file, canSave: canClean(bytes), details: readDetails(bytes) });
    }
    releasePreviews();
    setPreviews({});
    setPhotos(read);
    setFailed([]);
    setTruncated(files.length > MAX_FILES);
    // The results are already on the page; the pictures follow one by one.
    for (const { id, file } of read) {
      try {
        const { element } = await drawPreview(file, PREVIEW);
        const url = await toThumbnail(element).finally(() => releaseCanvas(element));
        if (run.current !== current) {
          URL.revokeObjectURL(url);
          return;
        }
        previewUrls.current.push(url);
        setPreviews((all) => ({ ...all, [id]: url }));
      } catch {
        // This browser can't show the format: the space stays empty.
      }
    }
  }

  async function trySample() {
    const response = await fetch(`/photoagent/finder/${SAMPLE}`).catch(() => null);
    if (response?.ok) await check([new File([await response.blob()], SAMPLE, { type: 'image/jpeg' })]);
  }

  async function saveCopies(chosen: Photo[]) {
    const copies: File[] = [];
    const bad: number[] = [];
    for (const { id, file } of chosen) {
      try {
        const copy = withoutLocation(await readBytes(file), everything);
        const [, name, extension] = file.name.match(/^(.*?)(\.[^.]*)?$/)!;
        copies.push(new File([copy], `${name}-no-location${extension ?? ''}`, { type: file.type || 'image/heic' }));
      } catch {
        bad.push(id);
      }
    }
    setFailed((all) => [...all.filter((id) => !chosen.some((photo) => photo.id === id)), ...bad]);
    if (copies.length) await save(copies);
  }

  const savable = photos.filter((photo) => photo.canSave);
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
        <p className="text-sm text-(--pa-secondary)">{fill(ui.drop, { max: MAX_FILES })}</p>
        <button type="button" className="pa-btn-secondary" onClick={trySample}>
          {ui.sample}
        </button>
        <p className="text-sm text-(--pa-secondary)">{ui.sampleNote}</p>
      </div>

      <div aria-live="polite" className="mt-5 space-y-2">
        {photos.length > 0 && (
          <p className="font-semibold text-(--pa-title)" data-summary>
            {fill(ui.summary, {
              located: photos.filter((photo) => photo.details?.location).length,
              total: photos.length,
            })}
          </p>
        )}
        {truncated && <p>{fill(ui.tooMany, { max: MAX_FILES })}</p>}
      </div>

      {savable.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="size-5 accent-(--pa-accent-fill)"
              checked={everything}
              onChange={(event) => setEverything(event.target.checked)}
            />
            {ui.everything}
          </label>
          {savable.length > 1 && (
            <button type="button" className="pa-btn-secondary" onClick={() => saveCopies(savable)}>
              {ui.saveAll}
            </button>
          )}
        </div>
      )}

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {photos.map((photo) => {
          const { details } = photo;
          const place = details?.location;
          const coordinates = place && `${place.latitude.toFixed(5)}, ${place.longitude.toFixed(5)}`;
          return (
            <li key={photo.id} className="pa-clay flex min-w-0 gap-4 p-4" data-photo>
              <div className="size-24 shrink-0 overflow-hidden rounded-lg bg-(--pa-coral-bg)">
                {previews[photo.id] && (
                  // A blob made on this device: next/image has nothing to optimize.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previews[photo.id]} alt="" className="size-full object-cover" />
                )}
              </div>
              <div className="min-w-0 space-y-1 text-sm">
                <p className="truncate" title={photo.file.name}>
                  {photo.file.name}
                </p>
                <p className="font-semibold text-(--pa-title)">{place ? ui.found : details ? ui.none : ui.unknown}</p>
                {place && (
                  <p>
                    {coordinates}
                    <br />
                    <a
                      className="underline"
                      href={`https://maps.apple.com/?ll=${place.latitude},${place.longitude}&q=${encodeURIComponent(coordinates!)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ui.map}
                    </a>
                  </p>
                )}
                {details?.taken && (
                  <p className="text-(--pa-secondary)">
                    {ui.taken}: {formatTaken(details.taken, lang)}
                  </p>
                )}
                {details?.camera && (
                  <p className="break-words text-(--pa-secondary)">
                    {ui.camera}: {details.camera}
                  </p>
                )}
                {photo.canSave ? (
                  <button type="button" className="pa-btn-secondary mt-2 text-left" onClick={() => saveCopies([photo])}>
                    {ui.save}
                  </button>
                ) : (
                  <p>{ui.unsupported}</p>
                )}
                {failed.includes(photo.id) && <p role="alert">{ui.failed}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
