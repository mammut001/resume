import Image from 'next/image';
import type { Dictionary } from './dictionaries/en';
import PhoneScreenshot, { WatchScreenshot } from './DeviceFrame';
import { ICON_SRC } from './site';

export default function Hero({ dict }: { dict: Dictionary['hero'] }) {
  const titleLines = dict.title.split('\n');

  return (
    <section className="lm-section-hero px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <Image src={ICON_SRC} alt="" width={56} height={56} className="h-12 w-12 rounded-[14px]" />
            <div>
              <p className="text-lg font-semibold text-(--lm-text-primary)">LifeMint</p>
              <p className="lm-kicker">{dict.badge}</p>
            </div>
          </div>

          <h1 className="lm-h1 mt-6">
            {titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="lm-lead mt-5">{dict.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={dict.appStoreUrl} className="lm-btn-primary">
              <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              {dict.appStore}
            </a>
            <a href="#pillars" className="lm-btn-secondary">
              {dict.learnMore}
            </a>
          </div>

          <ul className="lm-meta mt-8">
            {dict.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 items-end justify-center gap-4 lg:justify-end lg:gap-6">
          <div className="w-[200px] sm:w-[250px] lg:w-[290px]">
            <PhoneScreenshot src="home" alt="LifeMint home with Today’s 3 and Study Work Expense Gym" priority />
          </div>
          <WatchScreenshot src="now" alt="LifeMint Apple Watch Now with Today’s 3" className="mb-4 lg:mb-8" />
        </div>
      </div>
    </section>
  );
}
