"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageToggle, T } from "./Language";
import ThemeToggle from "./ThemeToggle";
import { ICON_SRC, KANJO_PATH } from "./site";

export type NavLink = { href: string; en: string; zh: string };

// A hash-only href is a same-page anchor, so it stays a plain <a>; anything else is a route.
function NavItem({ href, en, zh, onClick, className }: NavLink & { onClick?: () => void; className?: string }) {
  return href.startsWith("#") ? (
    <a href={href} onClick={onClick} className={className}>
      <T en={en} zh={zh} />
    </a>
  ) : (
    <Link href={href} onClick={onClick} className={className}>
      <T en={en} zh={zh} />
    </Link>
  );
}

export default function Navbar({
  links,
  cta,
  themeLabel,
  menuLabel,
}: {
  links: NavLink[];
  cta?: NavLink;
  themeLabel: string;
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="kj-header">
      <div className="kj-wrap kj-header-inner">
        <Link href={KANJO_PATH} className="kj-brand">
          <Image src={ICON_SRC} alt="" width={32} height={32} className="size-8 rounded-[9px]" />
          Kanjo
        </Link>

        <nav className="kj-nav" aria-label="Sections">
          {links.map((link) => (
            <NavItem key={link.href} {...link} />
          ))}
        </nav>

        <div className="kj-header-right">
          <LanguageToggle />
          <ThemeToggle label={themeLabel} />
          {cta ? (
            <span className="kj-header-cta">
              <NavItem {...cta} className="kj-btn-primary kj-btn-sm" />
            </span>
          ) : null}
          <button
            type="button"
            className="kj-icon-btn kj-burger"
            aria-expanded={open}
            aria-label={menuLabel}
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6 L18 18 M18 6 L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7 H20 M4 12 H20 M4 17 H20" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="kj-mobile-menu" aria-label="Sections">
          {links.map((link) => (
            <NavItem key={link.href} {...link} onClick={close} />
          ))}
        </nav>
      ) : null}
    </header>
  );
}
