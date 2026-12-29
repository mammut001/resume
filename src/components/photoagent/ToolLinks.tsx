import type { Locale } from './site';
import { toolList, toolPath, type ToolId } from './tools';

/** One card for each free web tool, except the one the reader is on. */
export default function ToolLinks({ lang, current }: { lang: Locale; current?: ToolId }) {
  return toolList
    .filter(({ id }) => id !== current)
    .map(({ id, copy }) => (
      <a
        key={id}
        href={toolPath(id, lang)}
        className="pa-clay mt-4 flex items-center justify-between gap-4 p-5 text-(--pa-title) hover:underline"
      >
        <span>
          <strong>{copy[lang].link}</strong>
          <span className="mt-1 block text-sm text-(--pa-secondary)">{copy[lang].linkNote}</span>
        </span>
        <span aria-hidden="true">→</span>
      </a>
    ));
}
