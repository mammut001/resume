import { SITE_URL, pageUrl, type Locale } from './site';

/** Tells search engines where a page sits, so a result can read "PhotoAgent › Compare" instead of the bare address. */
export default function Breadcrumbs({ lang, title, path }: { lang: Locale; title: string; path: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'PhotoAgent', item: SITE_URL + pageUrl(lang) },
      { '@type': 'ListItem', position: 2, name: title, item: SITE_URL + path },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}
