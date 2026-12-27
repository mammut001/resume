import Image from 'next/image';
import type { Dictionary } from './dictionaries/en';
import AppStoreButton from './AppStoreButton';
import PhoneScreenshot from './DeviceFrame';
import { ICON_SRC } from './site';

export default function Hero({
  dict,
  appStore,
  screenshotLocale,
}: {
  dict: Dictionary['hero'];
  appStore: Dictionary['appStore'];
  screenshotLocale: 'en' | 'zh';
}) {
  const titleLines = dict.title.split('\n');

  return (
    <section className="pa-section-hero px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] gap-12 lg:gap-16 items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <Image src={ICON_SRC} alt="" width={56} height={56} className="w-12 h-12 rounded-[14px]" />
            <div>
              <p className="text-lg font-bold text-(--pa-title)">PhotoAgent</p>
              <p className="text-xs tracking-wide text-(--pa-secondary)">{dict.badge}</p>
            </div>
          </div>

          <h1 className="pa-h1 mt-6 wrap-break-word">
            {titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="pa-lead mt-5">{dict.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <AppStoreButton dict={appStore} placement="hero" />
            <a href="#search" className="pa-btn-secondary">
              {dict.tryDemo}
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <ul className="pa-meta mt-8">
            {dict.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <PhoneScreenshot
            src={`/photoagent/screenshots/${screenshotLocale}/home.webp`}
            alt={dict.screenshotAlt}
            className="w-[250px] sm:w-[290px]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
