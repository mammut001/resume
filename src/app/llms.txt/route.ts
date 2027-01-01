import { comparisonPath } from '@/components/photoagent/comparison';
import { homeFaq } from '@/components/photoagent/questions';
import { toolList, toolPath } from '@/components/photoagent/tools';
import { LOCALES as LIFEMINT_LOCALES, pageUrl as lifemintUrl } from '@/components/lifemint/site';
import { TIP_TRACKER_SUBPATH, tipTracker } from '@/components/lifemint/tip-tracker';
import { guidePath, guides } from '@/components/photoagent/guides';
import { APP_STORE_URL, LANGUAGE_NAMES, LOCALES, SITE_URL, pageUrl } from '@/components/photoagent/site';

export const dynamic = 'force-static';

/** A plain-text summary of the site for AI assistants (llmstxt.org), built from the same data as the pages. */
export function GET() {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${path.startsWith('/') ? SITE_URL + path : path})${note ? `: ${note}` : ''}`;
  const text = [
    '# PhotoAgent and other apps by Payton Pei',
    '',
    '> PhotoAgent is an iPhone and iPad app that finds photos from a sentence you type or say, groups duplicates and similar shots, and helps you clean up after you review the matches. Photos are analyzed on the device and never uploaded.',
    '',
    '## How to use PhotoAgent',
    '',
    '1. Install it from the App Store on iOS 26 or iPadOS 26, and allow access to all photos or a selection.',
    '2. Type or say a request, such as “photos in Tokyo in March 2016” or “screenshots older than a year”.',
    '3. Check the matches, then add them to an album, favorite, hide or delete them. Deleting asks twice.',
    '',
    '## PhotoAgent facts',
    '',
    ...homeFaq.en.items.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
    '## PhotoAgent pages',
    '',
    link('PhotoAgent', pageUrl('en'), 'overview, free and Pro features'),
    link('App Store', APP_STORE_URL),
    link('Comparison', comparisonPath('en'), 'Apple Photos, HashPhotos, Cleanup, CleanMyPhone, Swipewipe and PhotoAgent, with prices'),
    link('Recorded searches', pageUrl('en', '/demo'), 'real results on sample photos you can download'),
    link('Changelog', pageUrl('en', '/changelog')),
    link('Privacy policy', '/photoagent/privacy'),
    link('Support', '/photoagent/support'),
    '',
    '## Free web tools',
    '',
    ...toolList.flatMap(({ id, copy }) => [
      link(copy.en.title, toolPath(id, 'en'), copy.en.lead),
      ...LOCALES.filter((l) => l !== 'en').map((l) => link(copy[l].title, toolPath(id, l), LANGUAGE_NAMES[l])),
    ]),
    '',
    '## iPhone photo guides',
    '',
    ...guides.map(({ slug, title }) => link(title, guidePath(slug))),
    '',
    '## Other apps and pages',
    '',
    link('All apps', '/apps'),
    link('Dogether', '/dogether/en', 'shared plans for families and friends'),
    link('LifeMint', '/lifemint/en', 'iPhone, iPad and Apple Watch app for servers and bartenders to log tips and shifts and see their real hourly rate'),
    ...LIFEMINT_LOCALES.map((l) => link(tipTracker[l].title, lifemintUrl(l, TIP_TRACKER_SUBPATH), l === 'en' ? 'log tips and hours in the browser, see tips per hour, download a CSV' : undefined)),
    link('Kanjo', '/kanjo'),
    link('Résumé', '/'),
    link('Posts', '/posts'),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
