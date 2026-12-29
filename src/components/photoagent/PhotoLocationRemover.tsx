'use client';

import { useRef, useState } from 'react';
import PhotoDrop from './PhotoDrop';
import type { LocationUi } from './location-tool';
import { formatTaken } from './photo-date';
import { MAX_FILES, copyOf, readBytes, saveFiles, usePreviews } from './photo-files';
import { canClean, readDetails, withoutLocation, type PhotoDetails } from './photo-location';
import { fill } from './site';

type Photo = { id: number; file: File; canSave: boolean; details: PhotoDetails | null };

export default function PhotoLocationRemover({ ui, lang }: { ui: LocationUi; lang: string }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const { previews, show } = usePreviews();
  const [failed, setFailed] = useState<number[]>([]);
  const [everything, setEverything] = useState(false);
  const [truncated, setTruncated] = useState(false);
  const run = useRef(0);

  async function check(files: File[]) {
    if (!files.length) return;
    const current = ++run.current;
    const read: Photo[] = [];
    for (const [id, file] of files.slice(0, MAX_FILES).entries()) {
      const bytes = await readBytes(file).catch(() => new Uint8Array());
      if (run.current !== current) return;
      read.push({ id, file, canSave: canClean(bytes), details: readDetails(bytes) });
    }
    setPhotos(read);
    setFailed([]);
    setTruncated(files.length > MAX_FILES);
    show(read);
  }

  async function saveCopies(chosen: Photo[]) {
    const copies: File[] = [];
    const bad: number[] = [];
    for (const { id, file } of chosen) {
      try {
        const copy = withoutLocation(await readBytes(file), everything);
        copies.push(copyOf(file, copy, 'no-location'));
      } catch {
        bad.push(id);
      }
    }
    setFailed((all) => [...all.filter((id) => !chosen.some((photo) => photo.id === id)), ...bad]);
    if (copies.length) await saveFiles(copies);
  }

  const savable = photos.filter((photo) => photo.canSave);
  return (
    <div>
      <PhotoDrop ui={ui} onFiles={check} />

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
