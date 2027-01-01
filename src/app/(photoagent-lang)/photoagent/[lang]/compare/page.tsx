import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  cleaners,
  cleanerSources,
  comparison,
  comparisonPath,
} from '@/components/photoagent/comparison';
import { HREFLANG, LANGUAGE_NAMES, LOCALES, isLocale, localeAlternates, pageUrl, OG_IMAGE } from '@/components/photoagent/site';
import { examples, hasDemo } from '@/components/photoagent/examples';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { applePhotos, applePhotosSource } from '@/components/photoagent/apple-photos';
import { comparisonFaq } from '@/components/photoagent/comparison-questions';
import Faq from '@/components/photoagent/Faq';
import { faqJsonLd } from '@/components/photoagent/questions';
import ToolLinks from '@/components/photoagent/ToolLinks';
import { toolsTitle } from '@/components/photoagent/tools';
import PriceLine from '@/components/photoagent/PriceLine';
import { priceFor } from '@/components/photoagent/prices';
import Breadcrumbs from '@/components/photoagent/Breadcrumbs';
import AppStoreButton from '@/components/photoagent/AppStoreButton';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
function language(lang: string) {
  if (!isLocale(lang)) notFound();
  return lang;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = language((await params).lang);
  const { title, intro: description } = comparison[lang];
  const url = comparisonPath(lang);
  return {
    title,
    description,
    alternates: localeAlternates(lang, '/compare'),
    openGraph: { title, description, url, images: [OG_IMAGE] },
  };
}

export default async function ComparePage({ params }: Props) {
  const lang = language((await params).lang);
  const copy = comparison[lang];
  const recorded = lang === 'zh' ? 'zh' : 'en';
  const order = { place: 0, month: 1, both: 2 };
  const searches = examples
    .filter((item) => 'filter' in item)
    .filter((item) => item.lang === recorded)
    .sort((a, b) => order[a.filter] - order[b.filter]);
  const pricing = cleaners[lang];
  const dict = await getDictionary(lang);
  const apple = applePhotos[lang];
  const faq = comparisonFaq[lang];
  const appleLocale = { en: 'en-us', zh: 'zh-cn', ja: 'ja-jp', ko: 'ko-kr', es: 'es-lamr', pt: 'pt-br', fr: 'fr-fr' }[lang];
  const sources = [
    ['Apple Photos', 'https://support.apple.com/' + appleLocale + '/guide/iphone/iph1978d9c23/ios'],
    ['HashPhotos', 'https://www.hashphotos.app/guides/feature/organize/smart-albums/'],
    ['PhotoAgent', pageUrl(lang, '#cleanup')],
  ];
  return (
    <div className="pa-root min-h-screen px-5 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', ...faqJsonLd(faq.items) }).replace(/</g, '\\u003c'),
        }}
      />
      <Breadcrumbs lang={lang} title={copy.title} path={pageUrl(lang, '/compare')} />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 py-7">
        <a className="text-xl font-bold" href={pageUrl(lang)}>
          ← PhotoAgent
        </a>
        <nav className="flex flex-wrap gap-4 text-sm" aria-label={dict.footer.language}>
          {LOCALES.map((l) => (
            <a
              key={l}
              href={comparisonPath(l)}
              lang={HREFLANG[l]}
              hrefLang={HREFLANG[l]}
              aria-current={lang === l ? 'page' : undefined}
              className="underline aria-[current]:font-bold"
            >
              {LANGUAGE_NAMES[l]}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl">
        <h1 className="pa-h2 mt-12 max-w-4xl">{copy.title}</h1>
        <p className="pa-lead mt-5 max-w-3xl">{copy.intro}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {copy.tasks.map(([heading, body], i) => (
            <section className="pa-clay flex flex-col gap-4 p-6" key={heading}>
              <p className="pa-kicker">{sources[i][0]}</p>
              <h2 className="text-2xl font-bold text-(--pa-title)">{heading}</h2>
              <p className="grow leading-relaxed">{body}</p>
              <a className="underline" href={sources[i][1]}>
                {copy.label} · {sources[i][0]}
              </a>
            </section>
          ))}
        </div>
        <p className="mt-5 text-sm text-(--pa-secondary)">{copy.note}</p>
        <section className="mt-14" id="apple-photos">
          <h2 className="max-w-4xl text-3xl font-bold">{apple.title}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed">{apple.intro}</p>
          <div className="mt-6">
            <table className="w-full table-fixed border-collapse text-left text-sm wrap-break-word hyphens-auto sm:text-base">
              <thead>
                <tr>
                  {apple.columns.map((column) => (
                    <th className="border-b border-current/20 py-3 pr-3 text-sm first:w-1/4 sm:pr-5" key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...apple.rows, [apple.cost, apple.apple, dict.pro.description] as const].map(([task, photos, agent]) => (
                  <tr className="align-top" key={task}>
                    <th className="border-b border-current/20 py-4 pr-3 sm:pr-5" scope="row">
                      {task}
                    </th>
                    <td className="border-b border-current/20 py-4 pr-3 sm:pr-5">{photos}</td>
                    <td className="border-b border-current/20 py-4 pr-3 sm:pr-5">{agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a className="mt-3 inline-block text-sm underline" href={applePhotosSource}>
            {apple.source}
          </a>
        </section>
        <section className="mt-14" id="pricing">
          <h2 className="max-w-4xl text-3xl font-bold">{pricing.title}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed">{pricing.intro}</p>
          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={pricing.title}>
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr>
                  {pricing.columns.map((column) => (
                    <th className="border-b border-current/20 py-3 pr-5 text-sm" key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.rows.map((row) => (
                  <tr className="align-top" key={row.id}>
                    <th className="border-b border-current/20 py-4 pr-5" scope="row">
                      {row.id === 'photoagent' ? (
                        row.name
                      ) : (
                        <a className="underline" href={cleanerSources[row.id]}>
                          {row.name}
                        </a>
                      )}
                    </th>
                    <td className="border-b border-current/20 py-4 pr-5">{row.pick}</td>
                    <td className="border-b border-current/20 py-4 pr-5">{row.pay}</td>
                    <td className="border-b border-current/20 py-4 whitespace-nowrap">{row.ios}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PriceLine lang={lang} initial={priceFor(lang)} className="mt-5 max-w-3xl" />
          <p className="mt-3 max-w-3xl text-sm text-(--pa-secondary)">{pricing.note}</p>
        </section>
        <section className="mt-14 max-w-3xl space-y-5">
          <h2 className="text-3xl font-bold">{copy.proof}</h2>
          <p>{copy.filters}</p>
          <table className="w-full text-left">
            <caption className="pb-2 text-left font-semibold">{copy.searches}</caption>
            <tbody>
              {searches.map((item) => (
                <tr className="border-t border-current/20" key={item.image}>
                  <th scope="row" className="py-3 font-normal">
                    <a href={item.image} lang={recorded} className="underline underline-offset-4">
                      {item.text}
                    </a>
                  </th>
                  <td className="pl-4 text-right font-semibold tabular-nums">{item.count}/8</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap gap-5 underline">
            <a href={pageUrl(hasDemo(lang) ? lang : 'en', '/demo')}>{copy.more}</a>
            <a href="/photoagent/demo/japan.zip" download>
              {copy.sample}
            </a>
          </div>
          <p>
            {dict.download.footnote} {dict.pro.description}{' '}
            <a className="underline" href={pageUrl(lang, '#pro')}>
              {dict.pro.eyebrow}
            </a>
          </p>
          <AppStoreButton placement="compare" dict={dict.appStore} />
        </section>
        <Faq title={faq.title} items={faq.items} className="max-w-5xl" />
        <section className="pa-section max-w-5xl">
          <h2 className="pa-h2">{toolsTitle[lang]}</h2>
          <ToolLinks lang={lang} />
        </section>
      </main>
    </div>
  );
}
