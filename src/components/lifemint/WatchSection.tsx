import type { Dictionary } from './dictionaries/en';
import { WatchScreenshot } from './DeviceFrame';
import Tide from './Tide';
import type { Locale } from './site';

export default function WatchSection({ dict, lang }: { dict: Dictionary['watch']; lang: Locale }) {
  return (
    <section id="watch" className="lm-section scroll-mt-16 px-5 sm:px-8">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <h2 className="lm-h2">{dict.title}</h2>
          <p className="lm-lead mt-4">{dict.description}</p>
          <dl className="mt-8 space-y-6">
            {dict.points.map((point) => (
              <div key={point.title}>
                <dt className="lm-h3">{point.title}</dt>
                <dd className="lm-body mt-1 max-w-[52ch]">{point.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lm-wash flex min-h-[400px] items-center justify-center gap-5 bg-(--lm-focus-wash) px-6 py-12 sm:gap-8">
          <Tide level={0.4} color="var(--lm-focus)" />
          <div className="relative w-[42%] max-w-[210px]">
            <WatchScreenshot shot="work" lang={lang} alt={dict.watchAlt} />
          </div>
          <div className="relative mt-20 w-[42%] max-w-[210px]">
            <WatchScreenshot shot="focus" lang={lang} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
