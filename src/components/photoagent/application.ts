import { releases } from './changelog';
import { APP_STORE_NAME, APP_STORE_DEVELOPER, APP_STORE_LIVE, APP_STORE_URL, ICON_SRC, SITE_URL, pageUrl, type Locale } from './site';

// A guide, the language selector and each translation describe the same App Store listing.
export function photoAgentApplication(lang: Locale) {
  return {
    '@type': 'MobileApplication',
    '@id': SITE_URL + '/photoagent#app',
    name: 'PhotoAgent',
    alternateName: APP_STORE_NAME,
    author: { '@type': 'Person', name: APP_STORE_DEVELOPER },
    url: SITE_URL + pageUrl(lang),
    applicationCategory: 'PhotographyApplication',
    operatingSystem: ['iOS 26+', 'iPadOS 26+'],
    softwareVersion: releases.find((release) => release.date)?.version,
    image: SITE_URL + ICON_SRC,
    screenshot: SITE_URL + '/photoagent/screenshots/' + (lang === 'zh' ? 'zh' : 'en') + '/home.webp',
    ...(APP_STORE_LIVE ? { downloadUrl: APP_STORE_URL, sameAs: APP_STORE_URL } : {}),
  };
}
