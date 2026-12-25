import { notFound } from 'next/navigation';
import { guides } from '@/components/photoagent/guides';
import { Guide, guideMetadata, type GuideProps } from '@/components/photoagent/GuidePage';

type Props = GuideProps;
export const dynamicParams = false;
export function generateStaticParams() {
  return ['en', 'zh'].flatMap((lang) => guides.map(({ slug }) => ({ lang, slug })));
}
async function language({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'zh') notFound();
  return lang;
}
export async function generateMetadata(props: Props) {
  return guideMetadata(props, await language(props));
}
export default async function Page(props: Props) {
  return <Guide params={props.params} lang={await language(props)} />;
}
