import { guides, guidePath } from './guides';

export default function GuideLinks({ current }: { current?: string }) {
  return (
    <section id="guides" className="pa-section mx-auto max-w-5xl px-6">
      <p className="pa-kicker">PhotoAgent guides</p>
      <h2 className="pa-h2 mt-3">{current ? 'More iPhone photo questions' : 'What would you like to do?'}</h2>
      <ul className="mt-6 divide-y divide-(--pa-card-border)">
        {guides
          .filter((g) => g.slug !== current)
          .map((g) => (
            <li key={g.slug}>
              <a
                className="flex items-center justify-between gap-4 py-5 font-semibold text-(--pa-title) hover:underline"
                href={guidePath(g.slug)}
              >
                {g.title}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
}
