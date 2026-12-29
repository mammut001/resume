import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PhotoDateEditor from '@/components/photoagent/PhotoDateEditor';
import ToolPage, { toolMetadata } from '@/components/photoagent/ToolPage';
import { dateTool } from '@/components/photoagent/date-tool';
import { HREFLANG, LOCALES, isLocale } from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? toolMetadata('date', lang) : {};
}

export default async function PhotoDateChangerPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ToolPage id="date" lang={lang}>
      <PhotoDateEditor ui={dateTool[lang].ui} lang={HREFLANG[lang]} />
    </ToolPage>
  );
}
