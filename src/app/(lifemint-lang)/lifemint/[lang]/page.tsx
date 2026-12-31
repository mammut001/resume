import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/lifemint/Navbar';
import Hero from '@/components/lifemint/Hero';
import RateCalculator from '@/components/lifemint/RateCalculator';
import PaySection from '@/components/lifemint/PaySection';
import DaySection from '@/components/lifemint/DaySection';
import NewsSection from '@/components/lifemint/NewsSection';
import WatchSection from '@/components/lifemint/WatchSection';
import ProSection from '@/components/lifemint/ProSection';
import DownloadCTA from '@/components/lifemint/DownloadCTA';
import Footer from '@/components/lifemint/Footer';
import HashScroll from '@/components/lifemint/HashScroll';
import { getDictionary } from '@/components/lifemint/get-dictionary';
import {
  APP_STORE_ID,
  APP_STORE_URL,
  OG_IMAGE,
  SITE_URL,
  isLocale,
  localeAlternates,
  ogLocale,
  pageUrl,
} from '@/components/lifemint/site';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: { absolute: dict.metadata.title },
    description: dict.metadata.description,
    applicationName: 'LifeMint',
    alternates: localeAlternates(lang),
    icons: {
      icon: [{ url: '/lifemint/favicon.png', type: 'image/png' }],
      apple: '/lifemint/apple-touch-icon.png',
    },
    itunes: { appId: APP_STORE_ID },
    openGraph: {
      type: 'website',
      siteName: 'LifeMint',
      url: pageUrl(lang),
      locale: ogLocale(lang),
      title: dict.metadata.ogTitle,
      description: dict.metadata.ogDescription,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'LifeMint' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.metadata.ogTitle,
      description: dict.metadata.ogDescription,
      images: [OG_IMAGE],
    },
  };
}

export default async function LifeMintPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'LifeMint',
    operatingSystem: 'iOS, iPadOS, watchOS',
    applicationCategory: 'ProductivityApplication',
    url: `${SITE_URL}${pageUrl(lang)}`,
    image: `${SITE_URL}${OG_IMAGE}`,
    downloadUrl: APP_STORE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HashScroll />
      <Navbar dict={dict.navbar} lang={lang} languageLabel={dict.footer.language} />
      <main id="main-content" className="min-h-screen">
        <Hero dict={dict.hero} lang={lang} />
        <RateCalculator dict={dict.rate} />
        <PaySection dict={dict.pay} lang={lang} />
        <DaySection dict={dict.day} lang={lang} />
        <NewsSection dict={dict.news} lang={lang} />
        <WatchSection dict={dict.watch} lang={lang} />
        <ProSection dict={dict.pro} lang={lang} />
        <DownloadCTA dict={dict.download} />
      </main>
      <Footer dict={dict.footer} lang={lang} />
    </>
  );
}
