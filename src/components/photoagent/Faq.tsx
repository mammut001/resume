import type { FaqItem } from './questions';

/** Questions with their answers in the open, so readers and crawlers see the same text. */
export default function Faq({ title, items }: { title: string; items: readonly FaqItem[] }) {
  return (
    <section id="faq" className="pa-section mx-auto max-w-5xl scroll-mt-16 px-6">
      <h2 className="pa-h2 mb-6">{title}</h2>
      <div className="pa-rows">
        {items.map(({ q, a }) => (
          <div key={q} className="border-t border-(--pa-card-border) py-5">
            <h3 className="pa-row-head">{q}</h3>
            <p className="pa-row-body mt-1">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
