import type { Dictionary } from './dictionaries/en';
import PhoneScreenshot from './DeviceFrame';
import type { Locale } from './site';

const SHOTS = ['tips', 'jobs', 'week'] as const;

export default function PaySection({ dict, lang }: { dict: Dictionary['pay']; lang: Locale }) {
  return (
    <section id="paycheck" className="lm-section scroll-mt-16 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-4">{dict.description}</p>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {SHOTS.map((shot) => (
            <article key={shot} className="lm-card flex flex-col overflow-hidden !pb-0">
              <h3 className="lm-h3">{dict.shots[shot].title}</h3>
              <p className="lm-body mt-2 mb-7">{dict.shots[shot].desc}</p>
              {/* The phone runs off the bottom of the card, so three tall screens stay a readable row. */}
              <div className="mx-auto mt-auto h-[380px] w-full max-w-[270px]">
                <PhoneScreenshot shot={shot} lang={lang} alt={dict.shots[shot].title} />
              </div>
            </article>
          ))}
        </div>

        <dl className="lm-card mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {dict.more.map((item) => (
            <div key={item.title}>
              <dt className="text-[17px] font-bold">{item.title}</dt>
              <dd className="lm-body mt-1 text-[15px]">{item.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
