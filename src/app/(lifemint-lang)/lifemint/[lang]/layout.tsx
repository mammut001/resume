import '@/components/lifemint/lifemint.css';
import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import { notFound } from 'next/navigation';
import { RootDocument } from '@/components/root-document';
import { getDictionary } from '@/components/lifemint/get-dictionary';
import { HREFLANG, LOCALES, isLocale } from '@/components/lifemint/site';

// The app's rounded face is SF Pro Rounded, which only Apple's own browsers offer; everyone else gets Nunito.
const rounded = Nunito({ subsets: ['latin'], variable: '--font-lm-rounded', display: 'swap' });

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
    { media: '(prefers-color-scheme: light)', color: '#e9f2f1' },
    { media: '(prefers-color-scheme: dark)', color: '#071317' },
  ],
};

/** The LifeMint pages' root: the document language, the scoped styles and the skip link. */
export default async function LifeMintLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <RootDocument lang={HREFLANG[lang]}>
      <div className={`lm-root ${rounded.variable} relative min-h-screen`} lang={HREFLANG[lang]}>
        <a href="#main-content" className="lm-skip-link">
          {dict.navbar.skip}
        </a>
        {children}
      </div>
    </RootDocument>
  );
}
