import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import HtmlLang from '@/components/photoagent/HtmlLang';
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
      <HtmlLang lang={HREFLANG[lang]} />
      <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-8">
        <Link href={pageUrl(lang)} className="text-sm font-semibold text-[color:var(--pa-accent-text)] hover:underline">
          {copy.back}
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher current={lang} label={dict.footer.language} subpath="/changelog" />
          <ThemeToggle label={dict.navbar.theme} />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <p className="text-sm font-bold text-[color:var(--pa-accent-text)]">PhotoAgent</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[color:var(--pa-title)]">{copy.title}</h1>
        <p className="mt-3 text-base text-[color:var(--pa-secondary)]">{copy.description}</p>
        <div className="mt-8 space-y-4">
          {releases.map((release) => (
            <article key={release.version} className="pa-clay p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold text-[color:var(--pa-title)]">{release.version}</h2>
                {release.date ? (
                  <time dateTime={release.date} className="text-sm text-[color:var(--pa-secondary)]">
                    {dateFormatter.format(new Date(release.date))}
                  </time>
                ) : (
                  <span className="text-sm font-semibold text-[color:var(--pa-accent-text)]">{copy.upcoming}</span>
                )}
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed">
                {release.notes[lang].map((note) => <li key={note}>{note}</li>)}
              </ul>
            </article>
          ))}
          <article className="pa-clay p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-bold text-[color:var(--pa-title)]">1.0</h2>
              <time dateTime={initialReleaseDate} className="text-sm text-[color:var(--pa-secondary)]">
                {dateFormatter.format(new Date(initialReleaseDate))}
              </time>
            </div>
            <p className="mt-3 text-base">{copy.initial}</p>
          </article>
        </div>
        <div className="mt-8">
          <AppStoreButton dict={dict.appStore} placement="changelog" />
        </div>
      </main>
    </div>
  );
}
