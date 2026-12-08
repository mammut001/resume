"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
} from "react";
import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import { Language } from "@/components/pipishrimp/translations";

const languages: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "zh", name: "中文" },
  { code: "ko", name: "한국어" },
  { code: "vi", name: "Tiếng Việt" },
];

interface LanguageSwitcherProps {
  /** When true, hide the language name and only show the flag. */
  compact?: boolean;
  /**
   * Optional callback fired after a language is picked. Used by the
   * mobile drawer to close itself when the user changes language
   * from inside the drawer.
   */
  onSelect?: () => void;
}

export function LanguageSwitcher({
  compact = false,
  onSelect,
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  // Roving-focus index. We initialise it from the active language so
  // the first time the user opens the menu the focus lands on the
  // currently-selected option. While the menu is open, the index is
  // driven entirely by user keyboard navigation; when the menu closes
  // it is recomputed from `language` so the next opening still lands
  // on the right row. We do this synchronously inside `selectAt` /
  // `closeMobile` instead of via a `useEffect` to avoid the
  // cascading-render lint rule (and the actual render cost).
  const initialIndex = Math.max(
    0,
    languages.findIndex((l) => l.code === language),
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = languages.find((l) => l.code === language);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape; restore focus to the trigger so keyboard users
  // don't get stranded inside a hidden dropdown.
  useEffect(() => {
    if (!open) return;
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  // When the dropdown opens, move focus onto the currently-active
  // row so screen readers announce it and keyboard users can pick up
  // from there.
  useEffect(() => {
    if (!open) return;
    // Defer until after the items have rendered.
    const id = requestAnimationFrame(() => {
      itemRefs.current[activeIndex]?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open, activeIndex]);

  const selectAt = useCallback(
    (idx: number) => {
      const lang = languages[idx];
      if (!lang) return;
      setLanguage(lang.code);
      // Keep the roving-focus index on the newly-selected option so
      // the *next* time the menu opens, focus lands on it again. This
      // is the "synchronous" alternative to a useEffect that would
      // re-derive `activeIndex` from `language` whenever it changes.
      setActiveIndex(idx);
      setOpen(false);
      triggerRef.current?.focus();
      onSelect?.();
    },
    [setLanguage, onSelect],
  );

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
    } else if (e.key === "Enter" || e.key === " ") {
      // Native <button> already toggles on Space/Enter; just open the
      // menu and let the active item receive focus.
      e.preventDefault();
      setOpen(true);
    }
  };

  const onListKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    switch (e.key) {
      case "ArrowDown": {
        e.preventDefault();
        const next = (idx + 1) % languages.length;
        setActiveIndex(next);
        itemRefs.current[next]?.focus();
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        const next = (idx - 1 + languages.length) % languages.length;
        setActiveIndex(next);
        itemRefs.current[next]?.focus();
        break;
      }
      case "Home": {
        e.preventDefault();
        setActiveIndex(0);
        itemRefs.current[0]?.focus();
        break;
      }
      case "End": {
        e.preventDefault();
        const last = languages.length - 1;
        setActiveIndex(last);
        itemRefs.current[last]?.focus();
        break;
      }
      case "Enter":
      case " ": {
        e.preventDefault();
        selectAt(idx);
        break;
      }
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKey}
        aria-label="Select language"
        aria-haspopup="menu"
        aria-expanded={open}
        className={[
          "inline-flex h-8 items-center gap-1.5 rounded border px-2 text-sm transition-colors",
          open
            ? "border-[var(--ps-border-strong)] text-[var(--ps-text)]"
            : "border-transparent text-[var(--ps-muted)] hover:border-[var(--ps-border)] hover:text-[var(--ps-text)]",
        ].join(" ")}
      >
        <span className="uppercase">{current?.code}</span>
        {!compact && (
          <span className="hidden text-[var(--ps-dim)] sm:inline">
            {current?.name}
          </span>
        )}
        <svg
          width={12}
          height={12}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Language options"
          className="absolute right-0 z-50 mt-1.5 min-w-[180px] overflow-hidden rounded-md border border-[var(--ps-border-strong)] bg-[var(--ps-surface)]"
        >
          {languages.map((lang, idx) => {
            const selected = language === lang.code;
            return (
              <button
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={idx === activeIndex ? 0 : -1}
                key={lang.code}
                onClick={() => selectAt(idx)}
                onKeyDown={(e) => onListKey(e, idx)}
                onFocus={() => setActiveIndex(idx)}
                className={[
                  "flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors focus-visible:bg-[var(--ps-raised)] focus-visible:outline-none",
                  selected
                    ? "text-[var(--ps-accent)]"
                    : "text-[var(--ps-text)] hover:bg-[var(--ps-raised)]",
                ].join(" ")}
              >
                <span className="w-6 uppercase text-[var(--ps-dim)]">{lang.code}</span>
                <span className="flex-1">{lang.name}</span>
                {selected && (
                  <svg
                    width={14}
                    height={14}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="text-[var(--ps-accent)]"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
