import type { Locale } from './site';

/** The app's screens (taken from 1.8.0 in the simulator, demo data), in the page's language, from public/lifemint/screenshots. */
export type PhoneShot = 'pay' | 'tips' | 'jobs' | 'home' | 'week';
export type WatchShot = 'work' | 'focus';

export const phoneShot = (shot: PhoneShot, lang: Locale) => `/lifemint/screenshots/${lang}/${shot}.webp`;
export const watchShot = (shot: WatchShot, lang: Locale) => `/lifemint/screenshots/${lang}/watch-${shot}.webp`;
