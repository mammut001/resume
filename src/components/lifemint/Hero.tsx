import type { Dictionary } from './dictionaries/en';
import AppStoreButton from './AppStoreButton';
import PhoneScreenshot from './DeviceFrame';
import SeaCreature from './SeaCreature';
import Tide from './Tide';
import type { Locale } from './site';

/** The phone stands in the water, as the app's own cards hold it: the second tide layer is drawn in front of it. */
export default function Hero({ dict, lang }: { dict: Dictionary['hero']; lang: Locale }) {
  return (
    <section id="top" className="px-3 pt-[76px] sm:px-5 md:pt-[84px]">
      <div className="lm-wash mx-auto max-w-[1360px] bg-(--lm-earn-wash)">
        <Tide level={0.24} color="var(--lm-earn-water)" />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 pt-10 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pt-0">
          <div className="min-w-0 md:py-20">
            <h1 className="lm-h1">
              {dict.title.split('\n').map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="lm-lead mt-5">{dict.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AppStoreButton label={dict.appStore} />
              <a href="#interactive-demo" className="lm-btn-secondary">
                {dict.tryIt}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-semibold text-(--lm-text-secondary)">
              {dict.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto h-[430px] w-full max-w-[330px] self-end sm:h-[500px] md:h-[600px]">
            <div className="absolute inset-x-6 top-0 md:inset-x-0 md:top-14">
              <PhoneScreenshot shot="pay" lang={lang} alt={dict.shotAlt} priority />
            </div>
            <SeaCreature name="octopus" className="lm-bob absolute -left-3 bottom-[70px] z-10 w-24 md:-left-20 md:bottom-[92px] md:w-32" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 h-[110px]">
          <Tide level={0.6} color="var(--lm-earn-water)" />
        </div>
      </div>
    </section>
  );
}
