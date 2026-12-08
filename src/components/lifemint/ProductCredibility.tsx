import type { Dictionary } from './dictionaries/en';

/** The one-line summary under the hero: a plain list, so it reads as a caption rather than a badge row. */
export default function ProductCredibility({ dict }: { dict: Dictionary['credibility'] }) {
  return (
    <div className="border-b border-(--lm-border)">
      <ul className="lm-meta mx-auto max-w-[1280px] px-6 py-5 lg:px-8">
        {dict.items.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
    </div>
  );
}
