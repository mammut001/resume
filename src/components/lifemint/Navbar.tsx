'use client';

import { type MouseEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import type { Dictionary } from './dictionaries/en';
import { ICON_SRC, pageUrl, type Locale } from './site';

export default function Navbar({ dict, lang, languageLabel }: { dict: Dictionary['navbar']; lang: Locale; languageLabel: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === pageUrl(lang) || pathname === `${pageUrl(lang)}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const linkClass =
    'px-4 py-2 text-sm text-(--lm-text-secondary) hover:text-(--lm-text-primary) rounded-lg hover:bg-(--lm-tint-5) transition-all duration-200';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-(--lm-white-80) backdrop-blur-md border-b border-(--lm-border)'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          <Link href={pageUrl(lang)} onClick={handleLogoClick} className="flex items-center gap-2.5 cursor-pointer" aria-label="Home">
            <Image
              src={ICON_SRC}
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-cover shadow-xs"
            />
            <span className="text-base font-semibold tracking-tight text-(--lm-text-primary)">LifeMint</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link href={`${pageUrl(lang)}#pillars`} onClick={(e) => scrollTo(e, 'pillars')} className={linkClass}>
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
            <Link href={`${pageUrl(lang)}#download`} onClick={(e) => scrollTo(e, 'download')} className="lm-btn-primary px-5 py-2 text-sm rounded-lg ml-2">
              {dict.download}
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle label={dict.theme} />
            <button className="p-3 text-(--lm-text-secondary) hover:text-(--lm-text-primary) transition-colors" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen} aria-controls="mobile-menu">
              <svg className="w-5 h-5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <div id="mobile-menu" className="md:hidden pb-5 pt-1 flex flex-col gap-1 border-t border-(--lm-border) mt-1">
            {[
              { label: dict.features, id: 'pillars' },
              { label: dict.tryDemo, id: 'interactive-demo' },
              { label: dict.download, id: 'download' },
            ].map((item) => (
              <Link key={item.id} href={`${pageUrl(lang)}#${item.id}`} onClick={(e) => scrollTo(e, item.id)} className="text-left text-(--lm-text-secondary) hover:text-(--lm-text-primary) hover:bg-(--lm-tint-5) px-4 py-3 rounded-xl transition-all">
                {item.label}
              </Link>
            ))}
            <Link href={pageUrl(lang, '/changelog')} onClick={() => setMobileOpen(false)} className="block text-left text-(--lm-text-secondary) hover:text-(--lm-text-primary) hover:bg-(--lm-tint-5) px-4 py-3 rounded-xl transition-all">
              {dict.changelog}
            </Link>
            <div className="px-4 pt-1">
              <LanguageSwitcher current={lang} label={languageLabel} onLanguageChange={() => setMobileOpen(false)} isMobile={true} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
