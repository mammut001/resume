import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Breadcrumbs from './Breadcrumbs';
import Image from 'next/image';
import type { ReactNode } from 'react';
import AppStoreButton from './AppStoreButton';
import { comparison, comparisonPath } from './comparison';
import Faq from './Faq';
import GuideLinks from './GuideLinks';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import ToolLinks from './ToolLinks';
import { getDictionary } from './get-dictionary';
import { faqJsonLd } from './questions';
import { HREFLANG, ICON_SRC, OG_IMAGE, SITE_URL, localeAlternates, ogLocale, pageUrl, type Locale } from './site';
import { toolPath, tools, toolsTitle, type ToolCopy, type ToolId } from './tools';

export function toolMetadata(id: ToolId, lang: Locale): Metadata {
  const { metaTitle: title, lead: description } = tools[id].copy[lang];
  return {
    title,
    description,
    icons: { icon: ICON_SRC },
    alternates: localeAlternates(lang, '/' + tools[id].slug),
    openGraph: { title, description, url: toolPath(id, lang), locale: ogLocale(lang), images: [OG_IMAGE] },
  };
}

/** The page around a free web tool: what it is, the tool, how it works and the questions people ask. */
export default async function ToolPage({ id, lang, children }: { id: ToolId; lang: Locale; children: ReactNode }) {
  const { slug, date } = tools[id];
  const copy: ToolCopy = tools[id].copy[lang];
  const dict = await getDictionary(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: copy.title,
        url: SITE_URL + toolPath(id, lang),
        description: copy.lead,
        inLanguage: HREFLANG[lang],
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        dateModified: date,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      },
      faqJsonLd(copy.faq),
    ],
  };
  return (
    <div className="pa-root min-h-screen pb-14" lang={HREFLANG[lang]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Breadcrumbs lang={lang} title={copy.title} path={toolPath(id, lang)} />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <a href={pageUrl(lang)} className="mr-auto flex items-center gap-3 text-xl font-bold">
          <Image src={ICON_SRC} alt="" width={40} height={40} className="rounded-xl" />
          PhotoAgent
        </a>
        <LanguageSwitcher current={lang} label={dict.footer.language} subpath={'/' + slug} />
        <ThemeToggle label={dict.navbar.theme} />
      </header>
      <main>
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-6">
          <h1 className="pa-h1">{copy.title}</h1>
          <p className="pa-lead my-6">{copy.lead}</p>
          {children}
        </div>
        <section className="pa-section mx-auto max-w-5xl px-6">
          <h2 className="pa-h2 mb-6">{copy.howTitle}</h2>
          <div className="pa-rows">
            {copy.how.map(([heading, body]) => (
              <div className="pa-row" key={heading}>
                <h3 className="pa-row-head">{heading}</h3>
                <p className="pa-row-body">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="pa-section mx-auto max-w-5xl px-6">
          <h2 className="pa-h2">{copy.appTitle}</h2>
          <p className="pa-lead my-5">{copy.app}</p>
          <AppStoreButton dict={dict.appStore} placement={id} />
          <a className="mt-5 block font-semibold underline" href={comparisonPath(lang)}>
            {comparison[lang].title} →
          </a>
        </section>
        <Faq title={copy.faqTitle} items={copy.faq} />
        {lang === 'en' || lang === 'zh' ? (
          <GuideLinks lang={lang} current={slug} currentTool={id} />
        ) : (
          <section className="pa-section mx-auto max-w-5xl px-6">
            <h2 className="pa-h2">{toolsTitle[lang]}</h2>
            <ToolLinks lang={lang} current={id} />
          </section>
        )}
      </main>
    </div>
  );
}
