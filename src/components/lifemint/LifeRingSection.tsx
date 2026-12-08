'use client';

import { useCallback, useRef, useState } from 'react';
import PhoneScreenshot from './DeviceFrame';
import { screenshots } from './assets';
import { DOMAIN_ACCENT, type DomainId } from './domains';
import type { Dictionary } from './dictionaries/en';

type IPhoneShot = keyof typeof screenshots.iphone;

function domainShot(key: string): IPhoneShot {
  return key in screenshots.iphone ? (key as IPhoneShot) : 'home';
}

export default function LifeRingSection({ dict }: { dict: Dictionary['ring'] }) {
  const [active, setActive] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const item = dict.items[active];
  const accent = DOMAIN_ACCENT[item.id as DomainId];
  const itemCount = dict.items.length;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let newIdx = active;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIdx = (active + 1) % itemCount;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIdx = (active - 1 + itemCount) % itemCount;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIdx = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIdx = itemCount - 1;
      }
      if (newIdx !== active) {
        setActive(newIdx);
        const btn = tabListRef.current?.querySelectorAll('[role="tab"]')[newIdx] as HTMLButtonElement;
        btn?.focus();
      }
    },
    [active, itemCount],
  );

  return (
    <section id="pillars" className="lm-section scroll-mt-20 px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        {/* Sticky below the fixed header (64px on phones, 68px from md up), with a solid background so the copy scrolls under it. */}
        <div
          className="lm-tabs sticky top-16 z-20 mt-8 bg-(--lm-bg) md:top-[68px]"
          role="tablist"
          aria-label={dict.title}
          ref={tabListRef}
          onKeyDown={handleKeyDown}
        >
          {dict.items.map((domain, i) => {
            const selected = active === i;
            const color = DOMAIN_ACCENT[domain.id];
            return (
              <button
                key={domain.id}
                role="tab"
                id={`domain-tab-${domain.id}`}
                aria-selected={selected}
                aria-controls={`domain-panel-${domain.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className="lm-tab"
                style={selected ? { color: color.text, borderBottomColor: color.solid } : undefined}
              >
                {domain.label}
              </button>
            );
          })}
        </div>

        <div
          key={item.id}
          id={`domain-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`domain-tab-${item.id}`}
          className="lm-domain-panel-enter mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className="min-w-0">
            <p className="lm-kicker" style={{ color: accent.text }}>
              {item.caption}
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-(--lm-text-primary) sm:text-[32px]">
              {item.title}
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-(--lm-text-secondary)">
              {item.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-(--lm-text-secondary)">
                  <svg
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: accent.text }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px]">
              <PhoneScreenshot src={domainShot(item.screenshot)} alt={item.title} />
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-lg text-sm text-(--lm-text-tertiary)">{dict.explainer}</p>
      </div>
    </section>
  );
}
