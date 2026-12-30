import type { Dictionary, DomainId } from './dictionaries/en';
import PhoneScreenshot from './DeviceFrame';
import SeaCreature, { type Creature } from './SeaCreature';
import type { Locale } from './site';

/** The creature that stands for each part of the day, as on Today in the app. */
const CREATURES: Record<DomainId, Creature> = { focus: 'blueTang', earn: 'octopus', spend: 'clownfish', move: 'turtle' };

export default function DaySection({ dict, lang }: { dict: Dictionary['day']; lang: Locale }) {
  return (
    <section id="pillars" className="lm-section scroll-mt-16 px-5 sm:px-8">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
        <div className="order-2 mx-auto w-full max-w-[280px] lg:order-1 lg:max-w-none">
          <PhoneScreenshot shot="home" lang={lang} alt={dict.homeAlt} />
        </div>
        <div className="order-1 min-w-0 lg:order-2">
          <h2 className="lm-h2">{dict.title}</h2>
          <p className="lm-lead mt-4">{dict.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {dict.items.map((item) => (
              <article key={item.id} className="lm-wash !rounded-[24px] p-6" style={{ background: `var(--lm-${item.id}-wash)` }}>
                <SeaCreature name={CREATURES[item.id]} className="w-16" />
                <h3 className="lm-h3 mt-3">{item.title}</h3>
                <p className="lm-body mt-1">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
