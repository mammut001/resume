'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Dictionary } from './dictionaries/en';
import { ICON_SRC, type Locale } from './site';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ dict, lang, languageLabel }: { dict: Dictionary['navbar']; lang: Locale; languageLabel: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#search', label: dict.search },
    { href: '#cleanup', label: dict.cleanup },
    { href: '#privacy', label: dict.privacy },
    { href: '#pro', label: dict.pro },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-(--pa-card-border) bg-(--pa-page)">
      <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2" aria-label="PhotoAgent">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 min-h-[44px]" aria-label={dict.home}>
          <Image src={ICON_SRC} alt="" width={32} height={32} className="w-8 h-8 shrink-0 rounded-[9px]" />
          <span className="hidden min-[360px]:inline truncate text-base font-bold text-(--pa-title)">PhotoAgent</span>
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="px-3 py-2 rounded text-sm font-semibold text-(--pa-secondary) hover:text-(--pa-title)">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-1">
          <LanguageSwitcher current={lang} label={languageLabel} />
          <ThemeToggle label={dict.theme} />
          <a href="#download" className="hidden sm:inline-flex pa-btn-primary ml-2 text-sm">
            {dict.download}
          </a>
          <button
            type="button"
            className="md:hidden w-11 h-11 grid place-items-center rounded text-(--pa-title)"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={dict.menu}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d={menuOpen ? 'M6 6 L18 18 M18 6 L6 18' : 'M4 7 L20 7 M4 12 L20 12 M4 17 L20 17'} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <ul id="mobile-menu" className="md:hidden px-4 pb-4 space-y-1">
          {[...links, { href: '#download', label: dict.download }].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-3 rounded text-base font-semibold text-(--pa-title) hover:bg-(--pa-coral-bg)"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
