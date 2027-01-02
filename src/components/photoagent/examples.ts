import type { Locale } from './site';

/** Languages with a page of recorded searches. */
export const demoLocales = ['en', 'zh', 'pt', 'es'] as const;
export type DemoLocale = (typeof demoLocales)[number];
export const hasDemo = (lang: Locale): lang is DemoLocale => demoLocales.some((l) => l === lang);

// Captured separately on 2026-12-25. Each row links to that request's actual results.
export const examples = [
  { group: 'travel', lang: 'en', text: 'Photos in Tokyo', count: 4, filter: 'place', image: '/photoagent/demo/travel-0.webp' },
  { group: 'travel', lang: 'zh', text: '东京的照片', count: 4, filter: 'place', image: '/photoagent/demo/travel-1.webp' },
  {
    group: 'travel',
    lang: 'en',
    text: 'Photos in Tokyo in March 2016',
    count: 3,
    filter: 'both',
    image: '/photoagent/demo/travel-2.webp',
  },
  {
    group: 'travel',
    lang: 'zh',
    text: '2016年3月在东京拍的照片',
    count: 3,
    filter: 'both',
    image: '/photoagent/demo/travel-3.webp',
  },
  {
    group: 'travel',
    lang: 'en',
    text: 'Photos in March 2016',
    count: 4,
    filter: 'month',
    image: '/photoagent/demo/travel-6.webp',
  },
  { group: 'travel', lang: 'zh', text: '2016年3月的照片', count: 4, filter: 'month', image: '/photoagent/demo/travel-7.webp' },
  { group: 'travel', lang: 'en', text: 'Photos in Nara', count: 1, image: '/photoagent/demo/travel-4.webp' },
  { group: 'travel', lang: 'en', text: 'Photos in Osaka', count: 1, image: '/photoagent/demo/travel-5.webp' },
  {
    group: 'screens',
    lang: 'en',
    text: 'screenshots older than a year',
    count: 6,
    image: '/photoagent/screenshot-test-1.png',
  },
  {
    group: 'screens',
    lang: 'zh',
    text: '一年前的截图',
    count: 6,
    image: '/photoagent/screenshot-test-2.png',
  },
] as const;
