'use client';

import { useCallback, useState, useRef } from 'react';
import { PhoneFrame } from './DeviceFrame';
import Image from 'next/image';
import { screenshots } from './assets';
import type { Dictionary } from './dictionaries/en';

/** One screenshot per explorer panel (same order as dict.explorer.panels). */
const PANEL_SCREENSHOTS: (keyof typeof screenshots.iphone | 'watch')[] = [
  'home',
  'expense',
  'fitness',
  'records',
  'profiles',
  'goals',
  'watch',
];

export default function FeatureExplorer({ dict }: { dict: Dictionary['explorer'] }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const panelCount = Math.min(dict.panels.length, PANEL_SCREENSHOTS.length);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let newIdx = activeTab;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIdx = (activeTab + 1) % panelCount;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIdx = (activeTab - 1 + panelCount) % panelCount;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIdx = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIdx = panelCount - 1;
      }
      if (newIdx !== activeTab) {
        setActiveTab(newIdx);
        const btn = tabListRef.current?.querySelectorAll('[role="tab"]')[newIdx] as HTMLButtonElement;
        btn?.focus();
      }
    },
    [activeTab, panelCount],
  );

  const shotKey = PANEL_SCREENSHOTS[activeTab];
  const panel = dict.panels[activeTab];

  return (
    <section className="lm-section px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="mx-auto w-full max-w-[320px] lg:mx-0">
            <PhoneFrame>
              <Image
                key={shotKey}
                src={shotKey === 'watch' ? screenshots.watch.home : screenshots.iphone[shotKey]}
                alt={panel?.title ?? ''}
                width={shotKey === 'watch' ? 416 : 720}
                height={shotKey === 'watch' ? 496 : 1560}
                unoptimized
                className="h-full w-full object-cover"
              />
            </PhoneFrame>
          </div>

          <div className="min-w-0">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Feature screenshots"
              onKeyDown={handleKeyDown}
              className="lm-tabs mb-6"
            >
              {dict.panels.slice(0, panelCount).map((tab, i) => (
                <button
                  key={tab.title}
                  role="tab"
                  id={`explorer-tab-${i}`}
                  aria-selected={activeTab === i}
                  aria-controls={`explorer-panel-${i}`}
                  tabIndex={activeTab === i ? 0 : -1}
                  onClick={() => setActiveTab(i)}
                  className="lm-tab"
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {dict.panels.slice(0, panelCount).map((tab, i) => (
              <div
                key={tab.title}
                id={`explorer-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`explorer-tab-${i}`}
                hidden={activeTab !== i}
                className="max-w-sm"
              >
                {activeTab === i && (
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-(--lm-text-primary)">{tab.title}</h3>
                    <p className="text-sm leading-relaxed text-(--lm-text-secondary) sm:text-base">{tab.desc}</p>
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
