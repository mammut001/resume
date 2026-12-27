import Image from 'next/image';
import type { Dictionary } from './dictionaries/en';
import { APP_STORE_NAME, APP_STORE_DEVELOPER, APPS_URL, DOGETHER_URL, ICON_SRC, LIFEMINT_URL, licensesUrl, pageUrl, privacyUrl, supportUrl, type Locale } from './site';
import { hasPress, press, pressPath } from './press';
import { changelog } from './changelog';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer({ dict, nav, lang }: { dict: Dictionary['footer']; nav: Dictionary['navbar']; lang: Locale }) {
  const linkClass = 'text-sm text-(--pa-secondary) hover:text-(--pa-title)';
  return (
    <footer className="border-t border-(--pa-card-border)">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <Image src={ICON_SRC} alt="" width={28} height={28} className="w-7 h-7 rounded-[8px]" />
              <span className="text-base font-bold text-(--pa-title)">PhotoAgent</span>
            </div>
            <p className="text-sm text-(--pa-secondary) max-w-xs">{dict.description}</p>
            {lang === 'en' && (
              <p className="mt-2 max-w-xs text-sm text-(--pa-secondary)">
                Listed on the App Store as {APP_STORE_NAME} by {APP_STORE_DEVELOPER}.
              </p>
            )}
          </div>
          <div>
            <h2 className="pa-kicker mb-3">{dict.product}</h2>
            <ul className="space-y-2">
              <li><a href="#search" className={linkClass}>{nav.search}</a></li>
              <li><a href="#cleanup" className={linkClass}>{nav.cleanup}</a></li>
              <li><a href="#pro" className={linkClass}>{nav.pro}</a></li>
              {hasPress(lang) && <li><a href={pressPath(lang)} className={linkClass}>{press[lang].title}</a></li>}
              <li><a href={pageUrl(lang, '/changelog')} className={linkClass}>{changelog[lang].title}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="pa-kicker mb-3">{dict.help}</h2>
            <ul className="space-y-2">
              <li><a href={privacyUrl(lang)} className={linkClass} data-link="privacy">{dict.privacy}</a></li>
              <li><a href={supportUrl(lang)} className={linkClass} data-link="support">{dict.support}</a></li>
              <li><a href={licensesUrl(lang)} className={linkClass} data-link="licenses">{dict.licenses}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="pa-kicker mb-3">{dict.moreApps}</h2>
            <ul className="space-y-2">
              <li><a href={LIFEMINT_URL} className={linkClass} data-link="lifemint">{dict.lifemint}</a></li>
              <li><a href={DOGETHER_URL} className={linkClass} data-link="dogether">{dict.dogether}</a></li>
              <li><a href={APPS_URL} className={linkClass} data-link="apps">{dict.allApps}</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-10 pt-6 border-t border-(--pa-card-border)">
          <p className="text-xs text-(--pa-secondary)">{dict.copyright}</p>
          <LanguageSwitcher current={lang} label={dict.language} />
        </div>
      </div>
    </footer>
  );
}
