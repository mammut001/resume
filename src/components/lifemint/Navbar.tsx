'use client';

import { type MouseEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import type { Dictionary } from './dictionaries/en';
import { ICON_SRC, pageUrl, type Locale } from './site';

export default function Navbar({ dict, lang, languageLabel }: { dict: Dictionary['navbar']; lang: Locale; languageLabel: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === pageUrl(lang) || pathname === `${pageUrl(lang)}/`;

  /** Modified clicks stay native, so the browser opens the link in a new tab or window. */
  const isPlainClick = (e: MouseEvent<HTMLAnchorElement>) =>
    e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  const scrollTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileOpen(false);
    if (!isHomePage || !isPlainClick(e)) return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isHomePage || !isPlainClick(e)) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkClass = 'inline-flex min-h-11 items-center px-3 text-[15px] font-semibold text-(--lm-text-secondary) hover:text-(--lm-text-primary) rounded-full';

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-(--lm-bg)">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0">
        <div className="flex h-16 items-center justify-between md:h-[68px]">
          <Link href={pageUrl(lang)} onClick={handleLogoClick} className="flex cursor-pointer items-center gap-2.5" aria-label="Home">
            <Image src={ICON_SRC} alt="" width={32} height={32} className="h-8 w-8 rounded-[10px] object-cover" />
            <span className="text-lg font-bold text-(--lm-text-primary)">LifeMint</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <Link href={`${pageUrl(lang)}#paycheck`} onClick={(e) => scrollTo(e, 'paycheck')} className={linkClass}>
              {dict.features}
            </Link>
            <Link href={`${pageUrl(lang)}#interactive-demo`} onClick={(e) => scrollTo(e, 'interactive-demo')} className={linkClass}>
              {dict.tryDemo}
            </Link>
            <Link href={pageUrl(lang, '/changelog')} className={linkClass}>
              {dict.changelog}
            </Link>
            <div className="mx-1">
              <LanguageSwitcher current={lang} label={languageLabel} onLanguageChange={() => {}} />
            </div>
            <ThemeToggle label={dict.theme} />
            <Link href={`${pageUrl(lang)}#download`} onClick={(e) => scrollTo(e, 'download')} className="lm-btn-primary lm-btn-small ml-2">
              {dict.download}
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle label={dict.theme} />
            <button className="grid h-11 w-11 place-items-center text-(--lm-text-secondary) hover:text-(--lm-text-primary)" onClick={() => setMobileOpen(!mobileOpen)} aria-label={dict.menu} aria-expanded={mobileOpen} aria-controls="mobile-menu">
              <svg className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-menu" className="mt-1 flex flex-col gap-1 border-t border-(--lm-border) pb-5 pt-1 md:hidden">
            {[
              { label: dict.features, id: 'paycheck' },
              { label: dict.tryDemo, id: 'interactive-demo' },
              { label: dict.download, id: 'download' },
            ].map((item) => (
              <Link key={item.id} href={`${pageUrl(lang)}#${item.id}`} onClick={(e) => scrollTo(e, item.id)} className="px-1 py-3 text-left font-semibold text-(--lm-text-secondary) hover:text-(--lm-text-primary)">
                {item.label}
              </Link>
            ))}
            <Link href={pageUrl(lang, '/changelog')} onClick={() => setMobileOpen(false)} className="block px-1 py-3 text-left font-semibold text-(--lm-text-secondary) hover:text-(--lm-text-primary)">
              {dict.changelog}
            </Link>
            <div className="-ml-1.5 pt-1">
              <LanguageSwitcher current={lang} label={languageLabel} onLanguageChange={() => setMobileOpen(false)} isMobile={true} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
