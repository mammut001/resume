'use client';

import type { Dictionary } from './dictionaries/en';

export default function SupportingFeatures({ dict }: { dict: Dictionary['supporting'] }) {
  return (
    <section id="features" className="lm-section px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        <div className="lm-rows mt-10">
          {dict.items.map((item: { icon: string; title: string; desc: string }, i: number) => (
            <div className="lm-row" key={i}>
              <h3 className="lm-row-head">{item.title}</h3>
              <p className="lm-row-body text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
