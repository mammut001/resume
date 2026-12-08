import '@/components/lifemint/lifemint.css';
import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { RootDocument } from '@/components/root-document';
import { getDictionary } from '@/components/lifemint/get-dictionary';
import { HREFLANG, LOCALES, isLocale } from '@/components/lifemint/site';

type Params = Promise<{ lang: string }>;

export const metadata: Metadata = {
  metadataBase: new URL('https://cv.paytonpei.top'),
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Only the six languages exist; /lifemint/anything-else is a 404. The static privacy and support pages win over [lang].
export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f6ef' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1410' },
  ],
};

/** The LifeMint pages' root: the document language, the scoped styles and the skip link. */
export default async function LifeMintLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <RootDocument lang={HREFLANG[lang]}>
      <div className="lm-root relative min-h-screen" lang={HREFLANG[lang]}>
        <noscript>
          <style>{'.lm-root .lm-reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a href="#top" className="lm-skip-link">
          {dict.navbar.skip}
        </a>
        {children}
      </div>
    </RootDocument>
  );
}
