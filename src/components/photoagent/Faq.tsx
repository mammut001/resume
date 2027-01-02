import type { FaqItem } from './questions';

/** Questions with their answers in the open, so readers and crawlers see the same text. */
export default function Faq({
  title,
  items,
  className = 'mx-auto max-w-5xl px-6',
}: {
  title: string;
  items: readonly FaqItem[];
  className?: string;
}) {
  return (
    <section id="faq" className={`pa-section scroll-mt-16 ${className}`}>
      <h2 className="pa-h2 mb-6">{title}</h2>
      <div className="pa-rows">
        {items.map(({ q, a, link }) => (
          <div key={q} className="border-t border-(--pa-card-border) py-5">
            <h3 className="pa-row-head">{q}</h3>
            <p className="pa-row-body mt-1">{a}</p>
            {link && (
              <a className="mt-2 inline-block underline underline-offset-4" href={link.href}>
                {link.label}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
