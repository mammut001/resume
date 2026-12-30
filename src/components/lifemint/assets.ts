import type { Locale } from './site';

/** The app's screens (1.8.0, demo data), in the page's language, from public/lifemint/screenshots. */
export type PhoneShot = 'pay' | 'tips' | 'jobs' | 'home' | 'week';
export type WatchShot = 'now' | 'summary';

export const phoneShot = (shot: PhoneShot, lang: Locale) => `/lifemint/screenshots/${lang}/${shot}.webp`;
export const watchShot = (shot: WatchShot) => `/lifemint/screenshots/watch/${shot}.webp`;
