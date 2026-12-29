'use client';

import { useRef, useState } from 'react';
import { MAX_FILES, readSample } from './photo-files';
import { fill } from './site';

type Text = { choose: string; drop: string; sample: string; sampleNote: string };

/** Where photos go in: a button, a place to drop files, and a sample to try. */
export default function PhotoDrop({ ui, onFiles }: { ui: Text; onFiles: (files: File[]) => void }) {
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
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
        onFiles(Array.from(event.dataTransfer.files));
      }}
    >
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []));
          // So choosing the same photos again still counts as a change.
          event.target.value = '';
        }}
      />
      <button type="button" className="pa-btn-primary" onClick={() => input.current?.click()}>
        {ui.choose}
      </button>
      <p className="text-sm text-(--pa-secondary)">{fill(ui.drop, { max: MAX_FILES })}</p>
      <button type="button" className="pa-btn-secondary" onClick={async () => onFiles(await readSample())}>
        {ui.sample}
      </button>
      <p className="text-sm text-(--pa-secondary)">{ui.sampleNote}</p>
    </div>
  );
}
