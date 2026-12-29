import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/photoagent/Breadcrumbs';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { RESUME_DATA } from '@/data/resume-data';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { examples } from '@/components/photoagent/examples';
import { hasPress, press, pressLocales, pressPath } from '@/components/photoagent/press';
import {
  HREFLANG,
  ICON_SRC,
  LANGUAGE_NAMES,
  OG_IMAGE,
  isLocale,
  pageUrl,
  privacyUrl,
} from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pressLocales.map((lang) => ({ lang }));
}
function language(lang: string) {
  if (!isLocale(lang) || !hasPress(lang)) notFound();
  return lang;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = language((await params).lang);
  const title = 'PhotoAgent | ' + press[lang].title;
  const description = press[lang].intro;
  return {
    title,
    description,
    alternates: {
      canonical: pressPath(lang),
      languages: {
        ...Object.fromEntries(pressLocales.map((l) => [HREFLANG[l], pressPath(l)])),
        'x-default': pressPath('en'),
      },
    },
    openGraph: { title, description, url: pressPath(lang), images: [OG_IMAGE] },
  };
}
export default async function PressPage({ params }: Props) {
  const lang = language((await params).lang);
  const copy = press[lang];
  const dict = await getDictionary(lang);
  const shotLang = lang === 'zh' ? 'zh' : 'en';
  const shots = examples.filter((e) => e.lang === shotLang && e.group === 'travel').slice(0, 2);
  const email = RESUME_DATA.contact.email;
  return (
    <div className="pa-root min-h-screen px-5 pb-16">
      <Breadcrumbs lang={lang} title={copy.title} path={pageUrl(lang, '/press')} />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 py-7">
        <a href={pageUrl(lang)} className="text-xl font-bold">
          ← PhotoAgent
        </a>
        <nav className="flex flex-wrap gap-4 text-sm" aria-label={dict.footer.language}>
          {pressLocales.map((l) => (
            <a
              key={l}
              href={pressPath(l)}
              hrefLang={HREFLANG[l]}
              lang={HREFLANG[l]}
              aria-current={l === lang ? 'page' : undefined}
              className="underline aria-[current]:font-bold"
            >
              {LANGUAGE_NAMES[l]}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto mt-10 max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h1 className="pa-h2">PhotoAgent · {copy.title}</h1>
            <p className="pa-lead">{copy.intro}</p>
            <div className="flex flex-wrap items-center gap-5">
              <AppStoreButton placement="press" dict={dict.appStore} />
              <a download href={ICON_SRC} className="flex items-center gap-2 underline">
                <Image alt="" src={ICON_SRC} width={40} height={40} className="rounded-xl" />
                {copy.icon} ↓
              </a>
            </div>
            <section className="pa-clay space-y-4 p-6">
              <h2 className="text-2xl font-bold">{copy.test}</h2>
              <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
                {copy.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <a href="/photoagent/demo/japan.zip" download className="inline-block font-bold underline">
                {copy.sample} ↓
              </a>
              <p className="text-sm text-(--pa-secondary)">{copy.credit}</p>
            </section>
          </div>
          <section>
            <h2 className="pa-kicker mb-5">{copy.images}</h2>
            <div className="grid grid-cols-2 gap-5">
              {shots.map((shot) => (
                <figure key={shot.image}>
                  <Image
                    sizes="(max-width: 767px) 45vw, 260px"
                    src={shot.image}
                    alt={shot.text}
                    lang={shotLang}
                    width={1206}
                    height={2622}
                    className="w-full rounded-2xl shadow-lg"
                  />
                  <figcaption className="mt-4 text-center">
                    <span lang={shotLang} className="block">
                      {shot.text}
                    </span>
                    <a href={shot.image} download className="inline-block py-3 font-semibold underline">
                      {shot.count} {copy.count} · WebP ↓
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
        <footer className="mt-10 space-y-4 border-t border-(--pa-card-border) pt-6">
          <p>
            {dict.download.footnote} {dict.pro.description} {copy.price}
          </p>
          <div className="flex flex-wrap gap-5 underline">
            <a href={privacyUrl(lang)}>{dict.footer.privacy}</a>
            <a href={pageUrl(lang, '#pro')}>{dict.pro.eyebrow}</a>
            <a className="break-all" href={'mailto:' + email}>
              {copy.contact} · {email}
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
