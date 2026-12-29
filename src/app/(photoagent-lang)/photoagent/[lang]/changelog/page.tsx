import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/photoagent/Breadcrumbs';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import LanguageSwitcher from '@/components/photoagent/LanguageSwitcher';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import { changelog, initialReleaseDate, releases } from '@/components/photoagent/changelog';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { HREFLANG, LOCALES, OG_IMAGE, isLocale, localeAlternates, ogLocale, pageUrl } from '@/components/photoagent/site';

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, description } = changelog[lang];
  const name = `${title} | PhotoAgent`;
  return {
    title: { absolute: name },
    description,
    alternates: localeAlternates(lang, '/changelog'),
    icons: {
      icon: [{ url: '/photoagent/favicon.png', type: 'image/png' }],
      apple: '/photoagent/apple-touch-icon.png',
    },
    openGraph: {
      type: 'website',
      siteName: 'PhotoAgent',
      url: pageUrl(lang, '/changelog'),
      locale: ogLocale(lang),
      title: name,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'PhotoAgent' }],
    },
  };
}

export default async function PhotoAgentChangelogPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = changelog[lang];
  const dict = await getDictionary(lang);
  const dateFormatter = new Intl.DateTimeFormat(HREFLANG[lang], {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <div className="pa-root min-h-screen" lang={HREFLANG[lang]}>
      <Breadcrumbs lang={lang} title={copy.title} path={pageUrl(lang, '/changelog')} />
      <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-8">
        <Link href={pageUrl(lang)} className="text-sm font-semibold text-(--pa-accent-text) hover:underline">
          {copy.back}
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher current={lang} label={dict.footer.language} subpath="/changelog" />
          <ThemeToggle label={dict.navbar.theme} />
        </div>
      </header>
      <main id="main-content" className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <p className="pa-kicker">PhotoAgent</p>
        <h1 className="pa-h1 mt-2">{copy.title}</h1>
        <p className="pa-lead mt-3">{copy.description}</p>
        <div className="pa-rows mt-10">
          {releases.map((release) => (
            <article key={release.version} className="border-t border-(--pa-card-border) py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="pa-row-title text-lg">{release.version}</h2>
                {release.date ? (
                  <time dateTime={release.date} className="text-sm text-(--pa-secondary)">
                    {dateFormatter.format(new Date(release.date))}
                  </time>
                ) : (
                  <span className="text-sm text-(--pa-accent-text)">{copy.upcoming}</span>
                )}
              </div>
              <ul className="mt-3 max-w-[62ch] list-disc space-y-2 pl-5 text-base leading-relaxed text-(--pa-secondary)">
                {release.notes[lang].map((note) => <li key={note}>{note}</li>)}
              </ul>
            </article>
          ))}
          <article className="border-t border-(--pa-card-border) py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="pa-row-title text-lg">1.0</h2>
              <time dateTime={initialReleaseDate} className="text-sm text-(--pa-secondary)">
                {dateFormatter.format(new Date(initialReleaseDate))}
              </time>
            </div>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-(--pa-secondary)">{copy.initial}</p>
          </article>
        </div>
        <div className="mt-10">
          <AppStoreButton dict={dict.appStore} placement="changelog" />
        </div>
      </main>
    </div>
  );
}
