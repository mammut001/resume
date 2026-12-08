'use client';

import { useState } from 'react';
import PhoneScreenshot from './DeviceFrame';
import Image from 'next/image';
import { screenshots } from './assets';
import type { Dictionary } from './dictionaries/en';

export default function ProductGallery({ dict }: { dict: Dictionary['productGallery'] }) {
  const [activeTab, setActiveTab] = useState(0);

  const THEMES = [
    {
      id: 'focus',
      label: dict.tabs.focus.label,
      title: dict.tabs.focus.title,
      description: dict.tabs.focus.description,
      main: 'home' as const,
      secondary: 'session-setup' as const,
    },
    {
      id: 'history',
      label: dict.tabs.history.label,
      title: dict.tabs.history.title,
      description: dict.tabs.history.description,
      main: 'records' as const,
      secondary: 'expense' as const,
    },
    {
      id: 'goals',
      label: dict.tabs.goals.label,
      title: dict.tabs.goals.title,
      description: dict.tabs.goals.description,
      main: 'goals' as const,
      secondary: 'earnings' as const,
    },
    {
      id: 'insights',
      label: dict.tabs.insights.label,
      title: dict.tabs.insights.title,
      description: dict.tabs.insights.description,
      main: 'fitness' as const,
      secondary: 'pay-schedule' as const,
    },
  ];

  const activeTheme = THEMES[activeTab];

  return (
    <section id="screenshots" className="lm-section scroll-mt-20 px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.subtitle}</p>

        {/* Desktop Theme Tabs */}
        <div className="lm-tabs mt-8 hidden lg:flex">
          {THEMES.map((theme, idx) => (
            <button
              key={theme.id}
              onClick={() => setActiveTab(idx)}
              aria-pressed={activeTab === idx}
              className="lm-tab"
            >
              {theme.label}
            </button>
          ))}
        </div>

        {/* Desktop Layout */}
        <div className="mt-10 hidden items-center lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          {/* Left: Main phone Frame */}
          <div className="flex items-center justify-center">
            <div className="lm-screenshot-enter w-full max-w-[380px]" key={activeTab + '-main'}>
              <PhoneScreenshot src={activeTheme.main} alt={activeTheme.label} />
            </div>
          </div>

          {/* Right: Secondary panel and details */}
          <div className="flex flex-col items-start justify-center gap-8">
            <div className="lm-screenshot-enter w-full max-w-[240px] overflow-hidden rounded-[24px] border border-(--lm-border) bg-(--lm-white) p-2" key={activeTab + '-sec'}>
              <Image
                src={screenshots.iphone[activeTheme.secondary]}
                alt=""
                width={720}
                height={1560}
                unoptimized
                className="h-auto w-full rounded-[16px] object-cover"
              />
            </div>
            <div className="max-w-sm">
              <h3 className="mb-2 text-lg font-semibold text-(--lm-text-primary)">
                {activeTheme.title}
              </h3>
              <p className="text-sm leading-relaxed text-(--lm-text-secondary) sm:text-base">
                {activeTheme.description}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile horizontal scroll-snap layout */}
        <div className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:hidden">
          {THEMES.map((theme) => (
            <div
              key={theme.id}
              className="w-[85vw] max-w-[320px] shrink-0 snap-center"
            >
              <div className="mb-6">
                <span className="lm-kicker mb-1.5 block">
                  {theme.label}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-(--lm-text-primary)">
                  {theme.title}
                </h3>
                <p className="text-sm leading-relaxed text-(--lm-text-secondary)">
                  {theme.description}
                </p>
              </div>

              <div className="relative flex h-[340px] items-end justify-center overflow-hidden p-4">
                {/* Main Screenshot */}
                <div className="z-10 w-[160px] translate-x-[-20px]">
                  <PhoneScreenshot src={theme.main} alt="" className="scale-95" />
                </div>
                {/* Secondary Screenshot */}
                <div className="absolute bottom-4 right-4 z-0 w-[120px] overflow-hidden rounded-[16px] border border-(--lm-border) bg-(--lm-white) p-1">
                  <Image src={screenshots.iphone[theme.secondary]} alt="" width={720} height={1560} unoptimized className="h-auto w-full rounded-[12px]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
