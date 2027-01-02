import { releases } from './changelog';
import data from './prices.json';
import { APP_STORE_NAMES, APP_STORE_DEVELOPER, APP_STORE_LIVE, APP_STORE_URL, ICON_SRC, SITE_URL, pageUrl, type Locale } from './site';

const [currency, yearly, lifetime] = data.prices.US as [string, number, number];

// A guide, the language selector and each translation describe the same App Store listing.
export function photoAgentApplication(lang: Locale) {
  return {
    '@type': 'MobileApplication',
    '@id': SITE_URL + '/photoagent#app',
    name: 'PhotoAgent',
    alternateName: APP_STORE_NAMES[lang],
    author: { '@type': 'Person', name: APP_STORE_DEVELOPER },
    url: SITE_URL + pageUrl(lang),
    applicationCategory: 'PhotographyApplication',
    operatingSystem: ['iOS 26+', 'iPadOS 26+'],
    softwareVersion: releases.find((release) => release.date)?.version,
    image: SITE_URL + ICON_SRC,
    // The US prices, as on the static pages. Visitors elsewhere see their own on the page.
    offers: [
      { '@type': 'Offer', name: 'Free download', price: 0, priceCurrency: currency },
      { '@type': 'Offer', name: 'PhotoAgent Pro, yearly', price: yearly, priceCurrency: currency },
      { '@type': 'Offer', name: 'PhotoAgent Pro, lifetime', price: lifetime, priceCurrency: currency },
    ],
    screenshot: SITE_URL + '/photoagent/screenshots/' + (lang === 'zh' ? 'zh' : 'en') + '/home.webp',
    ...(APP_STORE_LIVE ? { downloadUrl: APP_STORE_URL, sameAs: APP_STORE_URL } : {}),
  };
}
