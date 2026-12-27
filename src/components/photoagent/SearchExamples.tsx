'use client';

import Image from 'next/image';
import { useState } from 'react';
import { examples } from './examples';

import type { ComparisonLocale } from './comparison';

const labels = {
  en: {
    results: 'Search results',
    hint: 'Choose a request to see the screen captured during the test.',
    open: 'View full screenshot',
    zoom: 'Open image for detail',
    back: 'Back to requests',
  },
  zh: {
    results: '搜索结果',
    hint: '点选一句话，查看当时的 App 截图。',
    open: '打开原始截图',
    zoom: '点图放大',
    back: '返回搜索列表',
  },
  pt: {
    results: 'Resultados da busca',
    hint: 'Escolha uma busca em inglês ou chinês para ver a captura original.',
    open: 'Abrir captura de tela',
    zoom: 'Toque para ampliar',
    back: 'Voltar às buscas',
  },
  es: {
    results: 'Resultados de búsqueda',
    hint: 'Elige una búsqueda en inglés o chino para ver la captura original.',
    open: 'Abrir captura de pantalla',
    zoom: 'Toca para ampliar',
    back: 'Volver a las búsquedas',
  },
};

export default function SearchExamples({
  lang,
  travel,
  screens,
}: {
  lang: ComparisonLocale;
  travel: string;
  screens: string;
}) {
  const zh = lang === 'zh';
  const t = labels[lang];
  const [selected, setSelected] = useState(zh ? 1 : 0);
  const result = examples[selected];
  return (
    <section aria-label={t.results} className="grid min-w-0 gap-8 md:grid-cols-[1fr_36%] md:gap-12">
      <div className="min-w-0">
        <p className="mb-5 text-(--pa-secondary)">{t.hint}</p>
        {(['travel', 'screens'] as const).map((group) => (
          <div className="mb-6" key={group}>
            <h2 className="pa-kicker mb-2">{group === 'travel' ? travel : screens}</h2>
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
          {zh
            ? '找到 ' + result.count + ' 张'
            : result.count +
              (lang === 'en'
                ? result.count === 1
                  ? ' match'
                  : ' matches'
                : result.count === 1
                  ? ' resultado'
                  : ' resultados')}
        </figcaption>
        <a href={result.image} className="inline-block rounded-3xl" aria-label={t.open}>
          <Image
            src={result.image}
            width={360}
            height={780}
            unoptimized
            alt={'PhotoAgent · ' + t.results + ' · ' + result.text}
            className="h-auto max-h-[67vh] w-auto max-w-full rounded-3xl shadow-lg"
          />
        </a>
        <p className="mt-2 text-sm text-(--pa-secondary)">{t.zoom}</p>
        <a href="#requests" className="mt-4 inline-block underline md:hidden">
          {t.back}
        </a>
      </figure>
    </section>
  );
}
