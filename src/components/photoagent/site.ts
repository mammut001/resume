export const LOCALES = ['en', 'zh', 'ja', 'ko', 'es', 'pt', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const SITE_URL = 'https://cv.paytonpei.top';
/** The page's own path on the cv site. Links are root-relative: there is no basePath. */
export const PAGE_PATH = '/photoagent';

export const ICON_SRC = '/photoagent/icon.webp';
export const OG_IMAGE = '/photoagent/og-image.jpg';

/** PhotoAgent on the App Store (bundle doge.PhotoAgent, Apple ID 6838622854). */
// Storefront titles for the same Apple ID, checked against Apple's public listings.
export const APP_STORE_NAMES: Record<Locale, string> = {
  en: 'PhotoAgent: AI Photo Assistant',
  zh: 'PhotoAgent：AI 照片助手',
  pt: 'PhotoAgent: Assistente de foto',
  es: 'PhotoAgent: Asistente de fotos',
  ja: 'PhotoAgent: AI写真アシスタント',
  ko: 'PhotoAgent: AI 사진 도우미',
  fr: 'PhotoAgent: Assistant photo IA',
};
export const APP_STORE_NAME = APP_STORE_NAMES.en;
export const APP_STORE_DEVELOPER = 'DONG PEI';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6838622854';

/**
 * False until PhotoAgent is on sale. While false, every App Store button reads "Coming soon" and is not a link.
 * Flip this one flag to true on release day.
 */
export const APP_STORE_LIVE = true;

export const LIFEMINT_URL = '/lifemint';
export const DOGETHER_URL = '/dogether';
export const APPS_URL = '/apps';

/** The privacy policy and support pages on this site. Chinese readers land on their section (#zh). */
export function privacyUrl(lang: Locale) {
  return `/photoagent/privacy${lang === 'zh' ? '#zh' : ''}`;
}
export function supportUrl(lang: Locale) {
  return `/photoagent/support${lang === 'zh' ? '#zh' : ''}`;
}
export function licensesUrl(lang: Locale) {
  return `/photoagent/licenses${lang === 'zh' ? '#zh' : ''}`;
}

export function pageUrl(lang: Locale, subpath = '') {
  return `${PAGE_PATH}/${lang}${subpath}`;
}

export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
  ja: 'ja',
  ko: 'ko',
  es: 'es',
  pt: 'pt-BR',
  fr: 'fr',
};

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
};

/** The language names in the switcher, each in its own language. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
  ja: '日本語',
  ko: '한국어',
  es: 'Español',
  pt: 'Português (Brasil)',
  fr: 'Français',
};

/** Canonical + hreflang alternates for each language's page. */
export function localeAlternates(lang: Locale, subpath = '') {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[HREFLANG[l]] = pageUrl(l, subpath);
  languages['x-default'] = pageUrl('en', subpath);
  return { canonical: pageUrl(lang, subpath), languages };
}

export function ogLocale(lang: Locale) {
  return OG_LOCALE[lang];
}

/** Replaces {name} placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}

/** The page language for a browser language tag such as "zh-Hans-CN" or "fr-CA"; English for anything else. */
export function pickLocale(tag: string | undefined): Locale {
  const lower = (tag || 'en').toLowerCase();
  return LOCALES.find((l) => lower.startsWith(l)) ?? 'en';
}
