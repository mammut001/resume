import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import Faq from '@/components/photoagent/Faq';
import GuideLinks from '@/components/photoagent/GuideLinks';
import SimilarPhotoFinder from '@/components/photoagent/SimilarPhotoFinder';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import { faqJsonLd } from '@/components/photoagent/questions';
import { finder, finderDate, finderLocales, finderPath } from '@/components/photoagent/finder';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { HREFLANG, ICON_SRC, OG_IMAGE, SITE_URL, pageUrl } from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return finderLocales.map((lang) => ({ lang }));
}
async function language({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'zh') notFound();
  return lang;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await language(props);
  const { metaTitle: title, lead: description } = finder[lang];
  const url = finderPath(lang);
  return {
    title,
    description,
    icons: { icon: ICON_SRC },
    alternates: {
      canonical: url,
      languages: { en: finderPath('en'), 'zh-CN': finderPath('zh'), 'x-default': finderPath('en') },
    },
    openGraph: { title, description, url, images: [OG_IMAGE] },
  };
}

export default async function SimilarPhotoFinderPage(props: Props) {
  const lang = await language(props);
  const copy = finder[lang];
  const dict = await getDictionary(lang);
  const other = lang === 'zh' ? 'en' : 'zh';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: copy.title,
        url: SITE_URL + finderPath(lang),
        description: copy.lead,
        inLanguage: HREFLANG[lang],
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        dateModified: finderDate,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      },
      faqJsonLd(copy.faq),
    ],
  };
  return (
    <div className="pa-root min-h-screen pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <a href={pageUrl(lang)} className="flex items-center gap-3 text-xl font-bold">
          <Image src={ICON_SRC} alt="" width={40} height={40} className="rounded-xl" />
          PhotoAgent
        </a>
        <a className="ml-auto mr-4 text-sm underline" href={finderPath(other)} lang={HREFLANG[other]} hrefLang={HREFLANG[other]}>
          {other === 'en' ? 'English' : '简体中文'}
        </a>
        <ThemeToggle label={dict.navbar.theme} />
      </header>
      <main>
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-6">
          <h1 className="pa-h1">{copy.title}</h1>
          <p className="pa-lead my-6">{copy.lead}</p>
          <SimilarPhotoFinder ui={copy.ui} lang={HREFLANG[lang]} />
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
          <AppStoreButton dict={dict.appStore} placement="finder" />
        </section>
        <Faq title={copy.faqTitle} items={copy.faq} />
        <GuideLinks lang={lang} current="similar-photo-finder" />
      </main>
    </div>
  );
}
