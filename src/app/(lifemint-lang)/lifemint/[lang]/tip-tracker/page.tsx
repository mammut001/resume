import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/lifemint/AppStoreButton';
import PhoneScreenshot from '@/components/lifemint/DeviceFrame';
import Footer from '@/components/lifemint/Footer';
import Navbar from '@/components/lifemint/Navbar';
import TipLog from '@/components/lifemint/TipLog';
import { getDictionary } from '@/components/lifemint/get-dictionary';
import { APP_STORE_ID, HREFLANG, OG_IMAGE, SITE_URL, isLocale, localeAlternates, ogLocale, pageUrl } from '@/components/lifemint/site';
import { TIP_TRACKER_SUBPATH, tipTracker } from '@/components/lifemint/tip-tracker';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { metaTitle: title, metaDescription: description } = tipTracker[lang];
  return {
    title: { absolute: title },
    description,
    applicationName: 'LifeMint',
    alternates: localeAlternates(lang, TIP_TRACKER_SUBPATH),
    icons: {
      icon: [{ url: '/lifemint/favicon.png', type: 'image/png' }],
      apple: '/lifemint/apple-touch-icon.png',
    },
    itunes: { appId: APP_STORE_ID },
    openGraph: {
      type: 'website',
      siteName: 'LifeMint',
      url: pageUrl(lang, TIP_TRACKER_SUBPATH),
      locale: ogLocale(lang),
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'LifeMint' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
}

export default async function TipTrackerPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const copy = tipTracker[lang];
  const url = `${SITE_URL}${pageUrl(lang, TIP_TRACKER_SUBPATH)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: copy.title,
        description: copy.metaDescription,
        url,
        inLanguage: HREFLANG[lang],
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'LifeMint', item: `${SITE_URL}${pageUrl(lang)}` },
          { '@type': 'ListItem', position: 2, name: copy.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar dict={dict.navbar} lang={lang} languageLabel={dict.footer.language} />
      <main id="main-content" className="mx-auto min-h-screen max-w-[1200px] px-5 pt-28 pb-16 sm:px-8 md:pt-32 xl:px-0">
        <h1 className="lm-h1">{copy.title}</h1>
        <p className="lm-lead mt-5 mb-9">{copy.lead}</p>
        <TipLog dict={copy.log} />

        <section className="pt-16">
          <h2 className="lm-h2">{copy.what.title}</h2>
          <dl className="lm-card mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {copy.what.items.map((item) => (
              <div key={item.title}>
                <dt className="text-[17px] font-bold">{item.title}</dt>
                <dd className="lm-body mt-1">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pt-16">
          <h2 className="lm-h2">{copy.rules.title}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {copy.rules.items.map((item) => (
              <article key={item.place} className="lm-card">
                <h3 className="lm-h3">{item.place}</h3>
                <p className="lm-body mt-2">{item.text}</p>
                <a href={item.url} className="mt-3 inline-block text-[15px] font-semibold underline underline-offset-4">{item.source}</a>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[15px] text-(--lm-text-tertiary)">{copy.rules.note}</p>
        </section>

        <section className="pt-16">
          <h2 className="lm-h2">{copy.faqTitle}</h2>
          <div className="lm-card mt-8 space-y-7">
            {copy.faq.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-[17px] font-bold">{q}</h3>
                <p className="lm-body mt-1">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="download" className="scroll-mt-16 pt-16">
          <div className="lm-wash grid items-center gap-8 bg-(--lm-earn-wash) px-7 pt-9 sm:px-10 md:grid-cols-[1fr_280px]">
            <div className="md:pb-9">
              <h2 className="lm-h2">{copy.app.title}</h2>
              <p className="lm-lead mt-4 mb-7">{copy.app.desc}</p>
              <AppStoreButton label={dict.hero.appStore} />
              <p className="mt-4 text-[15px] text-(--lm-text-secondary)">{dict.download.footnote}</p>
            </div>
            <div className="mx-auto h-[380px] w-full max-w-[270px]">
              <PhoneScreenshot shot="tips" lang={lang} alt={dict.pay.shots.tips.title} />
            </div>
          </div>
        </section>
      </main>
      <Footer dict={dict.footer} lang={lang} />
    </>
  );
}
