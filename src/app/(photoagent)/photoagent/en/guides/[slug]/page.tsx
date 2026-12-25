import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import Discovery, { ShareGuide } from '@/components/photoagent/Discovery';
import GuideLinks from '@/components/photoagent/GuideLinks';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import { en } from '@/components/photoagent/dictionaries/en';
import { guidePath, guides } from '@/components/photoagent/guides';
import { ICON_SRC, OG_IMAGE, SITE_URL, pageUrl, privacyUrl } from '@/components/photoagent/site';

type Params = { slug: string };
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

function getGuide({ slug }: Params) {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, title, answer } = getGuide(await params);
  const url = guidePath(slug);
  return {
    title: title + ' | PhotoAgent',
    description: answer,
    alternates: { canonical: url },
    icons: { icon: ICON_SRC },
    openGraph: { type: 'article', title, description: answer, url, images: [OG_IMAGE] },
  };
}

export default async function Guide({ params }: { params: Promise<Params> }) {
  const g = getGuide(await params);
  const image = '/photoagent/screenshots/en/' + g.shot + '.webp';
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.answer,
    url: SITE_URL + guidePath(g.slug),
    image: SITE_URL + image,
    about: {
      '@type': 'MobileApplication',
      name: 'PhotoAgent',
      operatingSystem: 'iOS',
      url: SITE_URL + pageUrl('en'),
    },
  };
  return (
    <div className="pa-root min-h-screen pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }}
      />
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <a href={pageUrl('en')} className="flex items-center gap-3 text-xl font-bold">
          <Image src={ICON_SRC} alt="" width={40} height={40} className="rounded-xl" />
          PhotoAgent
        </a>
        <ThemeToggle label="Switch light or dark mode" />
      </header>
      <main>
        <article className="mx-auto grid max-w-5xl gap-10 px-6 py-10 md:grid-cols-[1fr_30%] md:py-16">
          <div>
            <a className="pa-kicker hover:underline" href={pageUrl('en', '#guides')}>
              iPhone photo guides
            </a>
            <h1 className="pa-h2 mt-4">{g.title}</h1>
            <p className="pa-lead my-6">{g.answer}</p>
            <div className="flex flex-wrap items-center gap-4">
              <AppStoreButton dict={en.appStore} placement={g.slug} />
              <ShareGuide />
            </div>
            <ol className="my-10 list-decimal space-y-7 pl-5 marker:font-bold marker:text-(--pa-accent-text)">
              {g.steps.map(([title, body]) => (
                <li key={title} className="pl-2">
                  <h2 className="text-xl font-bold text-(--pa-title)">{title}</h2>
                  <p className="mt-2 leading-relaxed">{body}</p>
                </li>
              ))}
            </ol>
            <aside className="pa-clay p-5">
              <h2 className="font-bold">{g.question}</h2>
              <p className="mt-2 leading-relaxed">{g.tip}</p>
            </aside>
            <p className="mt-6 text-sm leading-relaxed">
              {en.pro.description}{' '}
              <a className="underline" href={pageUrl('en', '#pro')}>
                Free &amp; Pro
              </a>{' '}
              ·{' '}
              <a className="underline" href={privacyUrl('en')}>
                Privacy
              </a>
            </p>
          </div>
          <figure className="mx-auto max-w-64">
            <Image
              unoptimized
              src={image}
              width={320}
              height={692}
              alt={en.gallery.shots[g.shot]}
              className="h-auto w-full rounded-3xl shadow-lg"
            />
            <figcaption className="mt-4 text-center text-sm text-(--pa-secondary)">
              {en.gallery.shots[g.shot]}. {en.gallery.description}
            </figcaption>
          </figure>
        </article>
        <div className="px-6">
          <Discovery page={g.slug} />
        </div>
        <GuideLinks current={g.slug} />
      </main>
    </div>
  );
}
