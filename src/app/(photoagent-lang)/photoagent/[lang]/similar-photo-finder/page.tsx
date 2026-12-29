import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SimilarPhotoFinder from '@/components/photoagent/SimilarPhotoFinder';
import ToolPage, { toolMetadata } from '@/components/photoagent/ToolPage';
import { finder } from '@/components/photoagent/finder';
import { HREFLANG, LOCALES, isLocale } from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? toolMetadata('finder', lang) : {};
}

export default async function SimilarPhotoFinderPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ToolPage id="finder" lang={lang}>
      <SimilarPhotoFinder ui={finder[lang].ui} lang={HREFLANG[lang]} />
    </ToolPage>
  );
}
