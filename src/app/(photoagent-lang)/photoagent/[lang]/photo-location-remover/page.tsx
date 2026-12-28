import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PhotoLocationRemover from '@/components/photoagent/PhotoLocationRemover';
import ToolPage, { toolMetadata } from '@/components/photoagent/ToolPage';
import { locationTool } from '@/components/photoagent/location-tool';
import { HREFLANG, LOCALES, isLocale } from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? toolMetadata('location', lang) : {};
}

export default async function PhotoLocationRemoverPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ToolPage id="location" lang={lang}>
      <PhotoLocationRemover ui={locationTool[lang].ui} lang={HREFLANG[lang]} />
    </ToolPage>
  );
}
