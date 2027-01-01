import { photoAgentApplication } from '@/components/photoagent/application';
import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/photoagent/Breadcrumbs';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import Discovery, { ShareGuide } from '@/components/photoagent/Discovery';
import ScreenshotExperiment from './ScreenshotExperiment';
import GuideLinks from '@/components/photoagent/GuideLinks';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import { getDictionary } from './get-dictionary';
import {
  guidePath,
  guides,
  chineseGuides,
  guideDates,
  type GuideLanguage,
} from '@/components/photoagent/guides';
import { ICON_SRC, OG_IMAGE, SITE_URL, pageUrl, privacyUrl } from '@/components/photoagent/site';

export type GuideProps = { params: Promise<{ lang: string; slug: string }> };

function getGuide(slug: string, lang: GuideLanguage) {
  const source = guides.find((g) => g.slug === slug);
  if (!source) notFound();
  return lang === 'zh' ? { ...source, ...chineseGuides[source.slug] } : source;
}

export async function guideMetadata({ params }: GuideProps, lang: GuideLanguage): Promise<Metadata> {
  const { slug, title, answer } = getGuide((await params).slug, lang);
  const url = guidePath(slug, lang);
  const { published, modified } = guideDates(slug, lang);
  return {
    title: title + ' | PhotoAgent',
    description: answer,
    alternates: {
      canonical: url,
      languages: { en: guidePath(slug), 'zh-CN': guidePath(slug, 'zh'), 'x-default': guidePath(slug) },
    },
    icons: { icon: ICON_SRC },
    openGraph: {
      type: 'article',
      publishedTime: published,
      modifiedTime: modified,
      title,
      description: answer,
      url,
      images: [OG_IMAGE],
    },
  };
}

export async function Guide({ params, lang }: GuideProps & { lang: GuideLanguage }) {
  const g = getGuide((await params).slug, lang);
  const zh = lang === 'zh';
  const dict = await getDictionary(lang);
  const { published, modified } = guideDates(g.slug, lang);
  const sample = g.slug === 'delete-old-screenshots';
  const caption = sample
    ? zh
      ? '在英文界面输入“一年前的截图”，找到 6 张。'
      : 'The one-year filter returned six screenshots.'
    : dict.gallery.shots[g.shot] + (zh ? '。' : '. ') + dict.gallery.description;
  const image = sample
    ? '/photoagent/screenshot-test-' + (zh ? '2' : '1') + '.png'
    : '/photoagent/screenshots/' + lang + '/' + g.shot + '.webp';
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    datePublished: published,
    dateModified: modified,
    inLanguage: zh ? 'zh-CN' : 'en',
    description: g.answer,
    url: SITE_URL + guidePath(g.slug, lang),
    image: SITE_URL + image,
    about: photoAgentApplication(lang),
  };
  return (
    <div className="pa-root min-h-screen pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }}
      />
      <Breadcrumbs lang={lang} title={g.title} path={guidePath(g.slug, lang)} />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <a href={pageUrl(lang)} className="flex items-center gap-3 text-xl font-bold">
          <Image src={ICON_SRC} alt="" width={40} height={40} className="rounded-xl" />
          PhotoAgent
        </a>
        <a className="ml-auto mr-4 text-sm underline" href={guidePath(g.slug, zh ? 'en' : 'zh')}>
          {zh ? 'English' : '简体中文'}
        </a>
        <ThemeToggle label={zh ? '切换深浅主题' : 'Switch light or dark mode'} />
      </header>
      <main>
        <article className="mx-auto grid max-w-5xl gap-10 px-6 py-10 md:grid-cols-[1fr_30%] md:py-16">
          <div>
            <a className="pa-kicker hover:underline" href={pageUrl(lang, '#guides')}>
              {zh ? 'iPhone 相册指南' : 'iPhone photo guides'}
            </a>
            <h1 className="pa-h2 mt-4">{g.title}</h1>
            <p className="pa-lead my-6">{g.answer}</p>
            <div className="flex flex-wrap items-center gap-4">
              <AppStoreButton dict={dict.appStore} placement={g.slug} />
              <ShareGuide zh={zh} />
            </div>
            <ol className="my-10 list-decimal space-y-7 pl-5 marker:font-bold marker:text-(--pa-accent-text)">
              {g.steps.map(([title, body]) => (
                <li key={title} className="pl-2">
                  <h2 className="text-xl font-bold text-(--pa-title)">{title}</h2>
                  <p className="mt-2 leading-relaxed">{body}</p>
                </li>
              ))}
            </ol>
            {g.slug === 'iphone-photo-organizer' && (
              <a className="mb-6 block font-semibold underline" href={pageUrl(lang, '/demo')}>
                {zh ? '看东京实测结果，下载 8 张旅行样本' : 'See the Tokyo results and download the eight sample photos'}
              </a>
            )}
            {g.slug === 'siri-photo-shortcuts' && (
              <a
                className="mb-6 block font-semibold underline"
                href={guidePath('delete-old-screenshots', lang) + '#sample'}
              >
                {zh ? '用样片核对一年前的截图筛选结果' : 'Check the one-year filter with sample screenshots'}
              </a>
            )}
            {sample && <ScreenshotExperiment zh={zh} />}
            <aside className="pa-clay p-5">
              <h2 className="font-bold">{g.question}</h2>
              <p className="mt-2 leading-relaxed">{g.tip}</p>
            </aside>
            <p className="mt-6 text-sm leading-relaxed">
              {dict.pro.description}{' '}
              <a className="underline" href={pageUrl(lang, '#pro')}>
                {zh ? '免费版与专业版' : 'Free & Pro'}
              </a>{' '}
              ·{' '}
              <a className="underline" href={privacyUrl(lang)}>
                {zh ? '隐私政策' : 'Privacy'}
              </a>
            </p>
          </div>
          <figure className="mx-auto max-w-64 self-start md:sticky md:top-8">
            <Image
              src={image}
              width={320}
              height={692}
              alt={caption}
              className="h-auto w-full rounded-3xl shadow-lg"
            />
            <figcaption className="mt-4 text-center text-sm text-(--pa-secondary)">{caption}</figcaption>
          </figure>
        </article>
        <div className="px-6">
          <Discovery page={g.slug} zh={zh} />
        </div>
        <GuideLinks lang={lang} current={g.slug} />
      </main>
    </div>
  );
}
