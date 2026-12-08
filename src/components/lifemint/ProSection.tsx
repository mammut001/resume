'use client';

import type { Dictionary } from './dictionaries/en';

function CheckIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`${className} shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function ProSection({ dict }: { dict: Dictionary['pro'] }) {
  const tiers = [
    { ...dict.free, price: null },
    { ...dict.lifetime, price: dict.lifetime.price },
  ];

  return (
    <section id="pro" className="lm-section px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        <div className="lm-rows mt-10">
          {tiers.map((tier) => (
            <div className="lm-row" key={tier.title}>
              <div>
                <h3 className="lm-row-head">{tier.title}</h3>
                {tier.price && <p className="lm-row-index mt-1 text-base">{tier.price}</p>}
              </div>
              <ul className="space-y-2.5 max-w-[62ch]">
                {tier.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-(--lm-text-secondary)">
                    <CheckIcon className="w-4 h-4 text-(--lm-brand-dark-text)" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-xs text-(--lm-text-tertiary) mt-6">{dict.footnote}</p>
      </div>
    </section>
  );
}
