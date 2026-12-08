'use client';

import { useCallback, useRef, useState } from 'react';
import PhoneScreenshot, { WatchScreenshot } from './DeviceFrame';
import type { Dictionary } from './dictionaries/en';

const TAB_VISUALS = [
  {
    kind: 'watch' as const,
    phoneSrc: 'home' as const,
    watchSrc: 'now' as const,
    phoneAlt: 'LifeMint Home with Today’s 3',
    watchAlt: 'LifeMint Watch Now',
  },
  {
    kind: 'live' as const,
    phoneSrc: 'records' as const,
    watchSrc: 'summary' as const,
    phoneAlt: 'LifeMint Records overview',
    watchAlt: 'LifeMint Watch Summary',
  },
  {
    kind: 'watch' as const,
    phoneSrc: 'home' as const,
    watchSrc: 'sync' as const,
    phoneAlt: 'LifeMint Home',
    watchAlt: 'LifeMint Watch Sync',
  },
];

export default function AppleEcosystemSection({ dict }: { dict: Dictionary['ecosystem'] }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabs = dict.tabs;
  const visual = TAB_VISUALS[activeTab] ?? TAB_VISUALS[0];
  const tabCount = tabs.length;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let newIdx = activeTab;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIdx = (activeTab + 1) % tabCount;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIdx = (activeTab - 1 + tabCount) % tabCount;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIdx = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIdx = tabCount - 1;
      }
      if (newIdx !== activeTab) {
        setActiveTab(newIdx);
        const btn = tabListRef.current?.querySelectorAll('[role="tab"]')[newIdx] as HTMLButtonElement;
        btn?.focus();
      }
    },
    [activeTab, tabCount],
  );

  return (
    <section className="lm-section px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex min-h-[340px] items-center justify-center gap-5 lg:order-2 lg:min-h-[420px]">
            <div
              key={`phone-${activeTab}`}
              className="w-[180px] transition-all duration-300 ease-out lg:w-[220px]"
              style={{
                opacity: visual.kind === 'watch' ? 0.55 : 1,
                transform: visual.kind === 'watch' ? 'scale(0.92)' : 'scale(1)',
              }}
            >
              <PhoneScreenshot src={visual.phoneSrc} alt={visual.phoneAlt} />
            </div>

            <div
              key={`watch-${activeTab}`}
              className="transition-all duration-300 ease-out"
              style={{
                opacity: 1,
                transform:
                  visual.kind === 'watch'
                    ? 'scale(1.08) translateY(-8px)'
                    : 'scale(1)',
              }}
            >
              <WatchScreenshot
                src={visual.watchSrc}
                alt={visual.watchAlt}
                className="mb-4 lg:mb-8"
              />
            </div>
          </div>

          <div className="min-w-0 lg:order-1">
            <div
              className="lm-tabs mb-6"
              role="tablist"
              aria-label={dict.title}
              ref={tabListRef}
              onKeyDown={handleKeyDown}
            >
              {tabs.map((tab: { title: string; desc: string; points: string[] }, i: number) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={activeTab === i}
                  aria-controls={`eco-panel-${i}`}
                  id={`eco-tab-${i}`}
                  tabIndex={activeTab === i ? 0 : -1}
                  onClick={() => setActiveTab(i)}
                  className="lm-tab"
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {tabs.map((tab: { title: string; desc: string; points: string[] }, i: number) => (
              <div
                key={i}
                role="tabpanel"
                id={`eco-panel-${i}`}
                aria-labelledby={`eco-tab-${i}`}
                hidden={activeTab !== i}
                className="transition-opacity duration-200 ease-out"
                style={{ opacity: activeTab === i ? 1 : 0 }}
              >
                {activeTab === i && (
                  <div>
                    <h3 className="mb-3 text-xl font-semibold text-(--lm-text-primary)">{tab.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-(--lm-text-secondary) sm:text-base">{tab.desc}</p>
                    <ul className="space-y-2">
                      {tab.points.map((point: string, j: number) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-(--lm-text-secondary)">
                          <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-(--lm-brand-text)" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
