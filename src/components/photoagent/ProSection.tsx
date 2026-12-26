import type { Dictionary } from './dictionaries/en';
import PriceLine from './PriceLine';
import { priceFor } from './prices';
import type { Locale } from './site';

export default function ProSection({ dict, lang }: { dict: Dictionary['pro']; lang: Locale }) {
  const tiers = [dict.free, dict.daily, dict.pro];

  return (
    <section id="pro" className="pa-section px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto">
        <p className="pa-kicker">{dict.eyebrow}</p>
        <h2 className="pa-h2 mt-3 text-balance">{dict.title}</h2>
        <p className="pa-lead mt-3">{dict.description}</p>
        <div className="pa-rows mt-10">
          {tiers.map((tier) => (
            <div className="pa-row" key={tier.label}>
              <div>
                <p className="pa-kicker">{tier.label}</p>
                <h3 className="pa-row-title mt-1">{tier.title}</h3>
              </div>
              <p className="pa-row-body text-sm">{tier.body}</p>
            </div>
          ))}
        </div>
        <PriceLine lang={lang} initial={priceFor(lang)} className="mt-6" />
        <p className="text-sm text-(--pa-secondary) mt-2">{dict.note}</p>
      </div>
    </section>
  );
}
