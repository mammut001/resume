import type { Dictionary } from './dictionaries/en';
import LocalPrice from './LocalPrice';
import { priceFor } from './prices';
import type { Locale } from './site';
import SeaCreature from './SeaCreature';

function Items({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <svg className="mt-[3px] h-4 w-4 shrink-0" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 6.500l2.700 2.700L10 3.300" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** The one night-water panel, as on the app's Pro page: dark in both themes. */
export default function ProSection({ dict, lang }: { dict: Dictionary['pro']; lang: Locale }) {
  const initial = priceFor(lang);
  return (
    <section id="pro" className="scroll-mt-20 px-3 py-8 sm:px-5">
      <div className="lm-wash mx-auto max-w-[1360px] bg-(--lm-deep) text-[#eaf5f3]">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 md:py-20">
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <h2 className="lm-h2">{dict.title}</h2>
              <p className="lm-lead mt-4 !text-[#b0c8cb]">{dict.description}</p>
            </div>
            <SeaCreature name="manta" className="lm-bob hidden w-36 shrink-0 sm:block md:w-44" />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] bg-white/[0.07] p-7">
              <h3 className="lm-h3">{dict.freeTitle}</h3>
              <Items items={dict.free} />
            </div>
            <div className="rounded-[24px] bg-[#ddf1ee] p-7 text-[#082128]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="lm-h3">{dict.proTitle}</h3>
                <p className="text-lg font-bold tabular-nums">
                  <LocalPrice lang={lang} text={dict.price} initial={initial} />
                </p>
              </div>
              <Items items={dict.proItems} />
            </div>
          </div>
          <p className="mt-5 text-[15px] text-[#92adb1]">
            <LocalPrice lang={lang} text={dict.footnote} initial={initial} />
          </p>
        </div>
      </div>
    </section>
  );
}
