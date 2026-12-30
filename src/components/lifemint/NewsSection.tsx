import Link from 'next/link';
import type { Dictionary } from './dictionaries/en';
import { pageUrl, type Locale } from './site';

export default function NewsSection({ dict, lang }: { dict: Dictionary['news']; lang: Locale }) {
  return (
    <section id="news" className="lm-section scroll-mt-16 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="lm-h2">{dict.title}</h2>
          <Link href={pageUrl(lang, '/changelog')} className="lm-btn-secondary lm-btn-small">
            {dict.all}
          </Link>
        </div>
        <ul className="lm-card mt-8 !py-2">
          {dict.items.map((item) => (
            <li key={item.title} className="grid gap-x-10 gap-y-1 border-(--lm-border) py-5 not-first:border-t md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <h3 className="text-[17px] font-bold">{item.title}</h3>
              <p className="lm-body">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
