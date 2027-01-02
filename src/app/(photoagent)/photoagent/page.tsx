import { limitedAlbums } from '@/components/photoagent/questions';
import { photoAgentApplication } from '@/components/photoagent/application';
import type { Metadata } from 'next';
import { en } from '@/components/photoagent/dictionaries/en';
import { guides, guidePath } from '@/components/photoagent/guides';
import { toolList, toolPath, toolsTitle } from '@/components/photoagent/tools';
import {
  APP_STORE_NAME,
  APP_STORE_DEVELOPER,
  APP_STORE_LIVE,
  APP_STORE_URL,
  LANGUAGE_NAMES,
  LOCALES,
  HREFLANG,
  OG_IMAGE,
  pageUrl,
  localeAlternates,
} from '@/components/photoagent/site';

export const metadata: Metadata = {
  title: { absolute: en.metadata.title },
  description: en.metadata.description,
  alternates: localeAlternates('en'),
  icons: { icon: '/photoagent/favicon.png', apple: '/photoagent/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: 'PhotoAgent',
    url: pageUrl('en'),
    title: en.metadata.ogTitle,
    description: en.metadata.ogDescription,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'PhotoAgent' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: en.metadata.ogTitle,
    description: en.metadata.ogDescription,
    images: [OG_IMAGE],
  },
};

// Keep campaign parameters and deep links. The initial HTML also works without JS.
const redirectScript = `(function(){var l=(navigator.languages&&navigator.languages[0]||navigator.language||'en').toLowerCase();var s=${JSON.stringify(
  LOCALES,
)};var c=s.find(function(code){return l===code||l.indexOf(code+'-')===0})||'en';location.replace('/photoagent/'+c+location.search+location.hash);})();`;

export default function PhotoAgentRoot() {
  const product = {
    '@context': 'https://schema.org',
    ...photoAgentApplication('en'),
    description: en.metadata.description,
  };
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-6 py-16 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, '\\u003c') }}
      />
      <h1 className="text-3xl font-bold">
        <a href={pageUrl('en')}>PhotoAgent for iPhone and iPad</a>
      </h1>
      <p>
        PhotoAgent is a photo organizer for iOS 26 and iPadOS 26 or later. Search by voice or text. Try “screenshots older than a year”, compare similar photos and
        review your selection before deleting. PhotoAgent analyzes photos on your device without uploading
        them.
      </p>
      <p>
        In our eight-photo sample, “Photos in Tokyo” found four pictures. Adding “in March 2016”
        left three because the cherry blossoms were photographed in April 2014.{' '}
        <a className="underline" href={pageUrl('en', '/demo')}>
          Compare both searches and download the sample photos
        </a>
      </p>
      <section>
        <h2 className="text-xl font-semibold">{limitedAlbums.en.q}</h2>
        <p>{limitedAlbums.en.a}</p>
        <a className="underline" href={limitedAlbums.en.link.href}>{limitedAlbums.en.link.label}</a>
      </section>
      <p>{en.pro.description}</p>
      {APP_STORE_LIVE && (
        <a className="inline-block rounded-lg bg-orange-800 px-5 py-3 text-white" href={APP_STORE_URL}>
          {en.appStore.download} · {APP_STORE_NAME} by {APP_STORE_DEVELOPER}
        </a>
      )}
      <nav aria-label="Languages" className="flex flex-wrap gap-4 underline">
        {LOCALES.map((l) => (
          <a key={l} href={pageUrl(l)} hrefLang={HREFLANG[l]} lang={HREFLANG[l]}>
            {LANGUAGE_NAMES[l]}
          </a>
        ))}
      </nav>
      <h2 className="text-xl font-semibold">{toolsTitle.en}</h2>
      <ul className="space-y-3">
        {toolList.map(({ id, copy }) => (
          <li key={id}>
            <a href={toolPath(id, 'en')} className="underline">
              {copy.en.link}
            </a>
          </li>
        ))}
      </ul>
      <h2 className="text-xl font-semibold">PhotoAgent guides</h2>
      <ul className="space-y-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <a href={guidePath(g.slug)} className="underline">
              {g.title}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
