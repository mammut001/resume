'use client';

import Image from 'next/image';
import { useState } from 'react';
import { examples } from './examples';

export default function SearchExamples({ zh }: { zh: boolean }) {
  const [selected, setSelected] = useState(zh ? 1 : 0);
  const result = examples[selected];
  return (
    <section
      aria-label={zh ? '搜索记录' : 'Search results'}
      className="grid min-w-0 gap-8 md:grid-cols-[1fr_36%] md:gap-12"
    >
      <div className="min-w-0">
        <p className="mb-5 text-(--pa-secondary)">
          {zh
            ? '点选一句话，查看当时的 App 截图。'
            : 'Choose a request to see the screen captured during the test.'}
        </p>
        {(['travel', 'screens'] as const).map((group) => (
          <div className="mb-6" key={group}>
            <h2 className="pa-kicker mb-2">
              {group === 'travel'
                ? zh
                  ? '日本旅行 · 8 张样图'
                  : 'Japan trip · 8 samples'
                : zh
                  ? '截图整理 · 10 张样图'
                  : 'Screenshot cleanup · 10 samples'}
            </h2>
            {examples.map(
              (row, i) =>
                row.group === group && (
                  <button
                    key={row.text}
                    type="button"
                    aria-pressed={selected === i}
                    aria-controls="recorded-result"
                    onClick={() => {
                      setSelected(i);
                      if (window.matchMedia('(max-width: 767px)').matches)
                        document.getElementById('recorded-result')?.scrollIntoView({ block: 'start' });
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-transparent px-3 py-3 text-left hover:bg-(--pa-card) aria-pressed:border-(--pa-accent-text) aria-pressed:bg-(--pa-card) aria-pressed:font-semibold focus-visible:outline-2"
                  >
                    <span lang={row.lang}>{row.text}</span>
                    <span className="shrink-0 rounded-lg bg-(--pa-coral-bg) px-2 py-1 text-sm font-bold text-(--pa-coral-fg) tabular-nums">
                      {row.count}
                      {zh ? ' 张' : ''}
                    </span>
                  </button>
                ),
            )}
          </div>
        ))}
      </div>
      <figure id="recorded-result" className="scroll-mt-4 self-start text-center md:sticky md:top-4">
        <figcaption className="mb-4 text-base font-semibold" aria-live="polite">
          <span lang={result.lang}>{result.text}</span> ·{' '}
          {zh ? '找到 ' + result.count + ' 张' : result.count + (result.count === 1 ? ' match' : ' matches')}
        </figcaption>
        <a
          href={result.image}
          className="inline-block rounded-3xl"
          aria-label={zh ? '打开原始截图' : 'View full screenshot'}
        >
          <Image
            src={result.image}
            width={360}
            height={780}
            unoptimized
            alt={zh ? 'PhotoAgent 搜索结果：' + result.text : 'PhotoAgent results for ' + result.text}
            className="h-auto max-h-[67vh] w-auto max-w-full rounded-3xl shadow-lg"
          />
        </a>
        <p className="mt-2 text-sm text-(--pa-secondary)">
          {zh ? '点图放大 · 英文界面' : 'Open image for detail · English interface'}
        </p>
        <a href="#requests" className="mt-4 inline-block underline md:hidden">
          {zh ? '返回搜索列表' : 'Back to requests'}
        </a>
      </figure>
    </section>
  );
}
