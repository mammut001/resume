'use client';

import { useRef, useState } from 'react';
import PhotoDrop from './PhotoDrop';
import type { DateUi } from './date-tool';
import { canSetDate, formatTaken, parseTaken, withDate } from './photo-date';
import { MAX_FILES, copyOf, readBytes, saveFiles, usePreviews } from './photo-files';
import { readDetails } from './photo-location';
import { fill } from './site';

type Photo = { id: number; file: File; canSave: boolean; time: number | null };
type Shift = { days: string; hours: string; minutes: string; earlier: boolean };

/** What `<input type="datetime-local">` holds, on the same clock as the photo's own date. */
const fromInput = (value: string) => parseTaken(value.slice(0, 16).replaceAll('-', ':').replace('T', ' ') + ':00');
const whole = (value: string) => Math.max(0, Math.floor(Number(value) || 0));

export default function PhotoDateEditor({ ui, lang }: { ui: DateUi; lang: string }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const { previews, show } = usePreviews();
  const [mode, setMode] = useState<'set' | 'shift'>('set');
  const [date, setDate] = useState('');
  const [shift, setShift] = useState<Shift>({ days: '0', hours: '0', minutes: '0', earlier: false });
  const [failed, setFailed] = useState<number[]>([]);
  const [truncated, setTruncated] = useState(false);
  const run = useRef(0);

  async function check(files: File[]) {
    if (!files.length) return;
    const current = ++run.current;
    const read: Photo[] = [];
    for (const [id, file] of files.slice(0, MAX_FILES).entries()) {
      const bytes = await readBytes(file).catch(() => new Uint8Array());
      if (run.current !== current) return;
      read.push({ id, file, canSave: canSetDate(bytes), time: parseTaken(readDetails(bytes)?.taken) });
    }
    setPhotos(read);
    setFailed([]);
    setTruncated(files.length > MAX_FILES);
    setDate('');
    show(read);
  }

  const start = fromInput(date);
  const minutes = whole(shift.days) * 1440 + whole(shift.hours) * 60 + whole(shift.minutes);
  /** The date a photo would get, or null when there is nothing to save yet. */
  function newTime({ canSave, id, time }: Photo) {
    if (!canSave) return null;
    // One second apart, so photos given the same date stay in the order they were chosen.
    if (mode === 'set') return start === null ? null : start + id * 1000;
    return time === null || !minutes ? null : time + (shift.earlier ? -1 : 1) * minutes * 60_000;
  }

  async function saveCopies(chosen: Photo[]) {
    const copies: File[] = [];
    const bad: number[] = [];
    for (const photo of chosen) {
      try {
        copies.push(copyOf(photo.file, withDate(await readBytes(photo.file), newTime(photo)!), 'new-date'));
      } catch {
        bad.push(photo.id);
      }
    }
    setFailed((all) => [...all.filter((id) => !chosen.some((photo) => photo.id === id)), ...bad]);
    if (copies.length) await saveFiles(copies);
  }

  const ready = photos.filter((photo) => newTime(photo) !== null);
  const field = 'mt-1 block rounded-lg border border-(--pa-secondary) bg-transparent px-3 py-2 text-base text-(--pa-title)';
  return (
    <div>
      <PhotoDrop ui={ui} onFiles={check} />

      <div aria-live="polite" className="mt-5 space-y-2">
        {photos.length > 0 && (
          <p className="font-semibold text-(--pa-title)" data-summary>
            {fill(ui.summary, { dated: photos.filter((photo) => photo.time !== null).length, total: photos.length })}
          </p>
        )}
        {truncated && <p>{fill(ui.tooMany, { max: MAX_FILES })}</p>}
      </div>

      {photos.some((photo) => photo.canSave) && (
        <div className="pa-clay mt-4 space-y-5 p-6">
          <fieldset className="flex flex-wrap gap-x-6 gap-y-3">
            <legend className="mb-3 font-semibold text-(--pa-title)">{ui.change}</legend>
            {(['set', 'shift'] as const).map((value) => (
              <label key={value} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="mode"
                  className="size-5 accent-(--pa-accent-fill)"
                  checked={mode === value}
                  onChange={() => setMode(value)}
                />
                {ui[value]}
              </label>
            ))}
          </fieldset>
          {mode === 'set' ? (
            <div>
              <label className="text-sm">
                {ui.newDate}
                <input
                  type="datetime-local"
                  className={field}
                  min="1800-01-01T00:00"
                  max="9999-12-31T23:59"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
              </label>
              <p className="mt-2 text-sm text-(--pa-secondary)">{ui.setNote}</p>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-end gap-4">
                {(['days', 'hours', 'minutes'] as const).map((unit) => (
                  <label key={unit} className="text-sm">
                    {ui[unit]}
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={99999}
                      className={field + ' w-24'}
                      value={shift[unit]}
                      onChange={(event) => setShift({ ...shift, [unit]: event.target.value })}
                    />
                  </label>
                ))}
                <label className="text-sm">
                  {ui.direction}
                  <select
                    className={field}
                    value={shift.earlier ? 'earlier' : 'later'}
                    onChange={(event) => setShift({ ...shift, earlier: event.target.value === 'earlier' })}
                  >
                    <option value="later">{ui.later}</option>
                    <option value="earlier">{ui.earlier}</option>
                  </select>
                </label>
              </div>
              <p className="mt-2 text-sm text-(--pa-secondary)">{ui.shiftNote}</p>
            </div>
          )}
          {photos.length > 1 && (
            <button type="button" className="pa-btn-primary" disabled={!ready.length} onClick={() => saveCopies(ready)}>
              {fill(ui.saveAll, { count: ready.length })}
            </button>
          )}
        </div>
      )}

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {photos.map((photo) => {
          const next = newTime(photo);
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
                {photo.canSave && (
                  <p>
                    {ui.now}: {photo.time === null ? ui.none : formatTaken(photo.time, lang)}
                  </p>
                )}
                {next !== null && (
                  <p className="font-semibold text-(--pa-title)" data-new>
                    {ui.after}: {formatTaken(next, lang)}
                  </p>
                )}
                {!photo.canSave && <p>{ui.unsupported}</p>}
                {photo.canSave && (
                  <button
                    type="button"
                    className="pa-btn-secondary mt-2 text-left"
                    disabled={next === null}
                    onClick={() => saveCopies([photo])}
                  >
                    {ui.save}
                  </button>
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
