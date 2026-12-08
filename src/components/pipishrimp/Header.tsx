"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  PAGE_PATH,
  githubRepoUrl,
  githubReleasesUrl,
} from "@/components/pipishrimp/siteConfig";

const GITHUB_URL = githubRepoUrl;
const DOWNLOAD_URL = githubReleasesUrl;

export function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: PAGE_PATH, label: t.nav.home },
    { href: `${PAGE_PATH}/about`, label: t.nav.about },
    { href: `${PAGE_PATH}/features`, label: t.nav.features },
    { href: `${PAGE_PATH}/architecture`, label: t.nav.architecture },
    { href: `${PAGE_PATH}/changelog`, label: t.nav.changelog },
  ];

  const isActive = (href: string) =>
    href === PAGE_PATH ? pathname === PAGE_PATH : pathname.startsWith(href);

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--ps-border)] bg-[var(--ps-bg)]/90 backdrop-blur">
      <div className="ps-container flex h-14 items-center justify-between gap-4">
        <Link
          href={PAGE_PATH}
          className="flex shrink-0 items-center gap-2.5 text-[var(--ps-text)]"
          aria-label="PipiShrimp home"
        >
          <Image
            src="/pipishrimp/shrimp-mark-64.png"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6"
            priority
          />
          <span className="text-sm font-semibold tracking-tight">pipishrimp</span>
        </Link>

        {/* The nav only appears once there is room for it next to the controls. */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "rounded px-2.5 py-1.5 text-sm transition-colors",
                  active
                    ? "text-[var(--ps-accent)]"
                    : "text-[var(--ps-muted)] hover:text-[var(--ps-text)]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-8 w-8 items-center justify-center rounded text-[var(--ps-muted)] transition-colors hover:text-[var(--ps-text)] sm:flex"
          >
            <svg width={18} height={18} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-btn ps-btn-primary hidden sm:inline-flex"
          >
            {t.header.download}
          </a>
          <button
            ref={triggerRef}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded text-[var(--ps-muted)] transition-colors hover:text-[var(--ps-text)] lg:hidden"
          >
            <svg width={18} height={18} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        data-state={mobileOpen ? "open" : "closed"}
        className={[
          "overflow-hidden border-[var(--ps-border)] bg-[var(--ps-bg)] transition-[max-height,opacity] duration-200 ease-out lg:hidden",
          mobileOpen ? "max-h-[80vh] border-t opacity-100" : "pointer-events-none max-h-0 opacity-0",
        ].join(" ")}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile" className="ps-container flex flex-col gap-1 py-4">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                aria-current={active ? "page" : undefined}
                className={[
                  "rounded px-2 py-2 text-sm transition-colors",
                  active
                    ? "text-[var(--ps-accent)]"
                    : "text-[var(--ps-muted)] hover:text-[var(--ps-text)]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mt-2 flex items-center gap-2 border-t border-[var(--ps-border)] pt-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="ps-btn flex-1"
            >
              GitHub
            </a>
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="ps-btn ps-btn-primary flex-1"
            >
              {t.header.download}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
