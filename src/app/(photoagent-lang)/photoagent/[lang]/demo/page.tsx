import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import SearchExamples from '@/components/photoagent/SearchExamples';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { guidePath } from '@/components/photoagent/guides';
import { ICON_SRC, OG_IMAGE, pageUrl } from '@/components/photoagent/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }];
}

const copy = {
  en: {
    title: 'Find iPhone photos by place and month',
    description:
      'Four of these real travel photos were taken in Tokyo. Add March 2016 and three remain. Compare the recorded PhotoAgent searches in English and Chinese, then try the same files.',
    method: 'How we tested',
    notes: [
      'On December 25, 2026 we typed each travel request into a development build of PhotoAgent 1.1.1 on an iPhone 18 Pro simulator running iOS 27.0. The screenshot cleanup requests were run earlier on an iPhone 17 Pro simulator with iOS 26.5. The images show saved results. This page never reads your library.',
      'The travel set has eight real photos from Wikimedia Commons, all released under CC0. Seven come from one trip in March and April 2016. The fourth Tokyo photo shows cherry blossoms in Ueno Park in April 2014, so asking for March 2016 leaves it out. The others were taken at Lake Kawaguchi near Mount Fuji, and in Kanazawa, Nara and Osaka.',
      'We kept the original capture dates and wrote the coordinates from each Commons page into the files. We also made them smaller and cropped one. This checks how search combines saved dates and locations, not whether it recognizes landmarks. A photo without coordinates may be missing.',
      'The separate screenshot set has seven marked PNGs and three JPEGs, all generated for testing. Six screenshots date from 2024 and one from September 2026. The 365-day cutoff moves as time passes.',
    ],
    try: 'Try the same searches',
    steps:
      'Unzip one set at a time. Save the originals to Photos, allow access and wait for indexing. Check that the dates, locations or screenshot flags survived import. Other photos in your library can change the counts. No deletion is needed.',
    simulator:
      'For a simulator test on Mac, open the extracted folder in Terminal and run the matching command with one test simulator booted.',
    credits: 'Photos by DimiTalen and Yiannis Theologos Michellis, via Wikimedia Commons (CC0). Links to every original are in CREDITS.txt inside the ZIP.',
    travel: 'Japan travel · 8 real photos',
    screens: 'Screenshot cleanup · 10 files',
    guide: 'How to review old screenshots',
    more: 'All photo guides',
  },
  zh: {
    title: '试试按地点和月份找 iPhone 照片',
    description:
      '用真实旅行照片测试：搜东京找到 4 张，限定到 2016 年 3 月后剩下 3 张。切换中英文请求，对照 PhotoAgent 当时的结果，也可以下载同一套图片自己试。',
    method: '我们怎么测的？',
    notes: [
      '2026 年 12 月 25 日，我们在 iPhone 18 Pro 模拟器（iOS 27.0）中运行 PhotoAgent 1.1.1 开发版，逐条输入旅行照片的请求。截图整理的两条请求此前在 iPhone 17 Pro 模拟器（iOS 26.5）中测试。这里展示保存的实测截图，网页不会读取你的相册。',
      '旅行样本是 8 张来自 Wikimedia Commons 的真实照片，均以 CC0 发布。其中 7 张拍摄于 2016 年 3 月至 4 月的同一次旅行。第 4 张东京照片是 2014 年 4 月的上野公园樱花，所以限定到 2016 年 3 月后会被排除。其余照片拍摄于富士山旁的河口湖、金泽、奈良和大阪。',
      '我们保留了原始拍摄日期，并把各张照片 Commons 页面上的坐标写入文件，另外缩小了尺寸，裁剪了其中一张。这个测试检查地点和日期能否一起筛选，不能用来衡量地标识别准确率。缺少坐标的照片可能搜不到。',
      '截图测试使用另一套为测试生成的样本，包含 7 张带截图标记的 PNG 和 3 张 JPEG。6 张截图来自 2024 年，另 1 张来自 2026 年 9 月。一年按 365 天计算，分界时间会随搜索日期变化。',
    ],
    try: '用同一套图片试一试',
    steps:
      '每次解压一套样本，把原图存到系统“照片”，授权后等待索引完成。检查导入后是否保留了日期、位置或截图标记。相册中已有的照片也可能符合条件，全程无需删除。',
    simulator: '使用 Mac 测试时，在终端进入解压后的图片目录，只启动一台测试模拟器，再运行对应命令。',
    credits: '照片作者：DimiTalen、Yiannis Theologos Michellis，来自 Wikimedia Commons（CC0）。每张原图的链接见 ZIP 内的 CREDITS.txt。',
    travel: '日本旅行 · 8 张真实照片',
    screens: '截图整理 · 10 张图片',
    guide: '怎样检查一年前的截图',
    more: '全部相册指南',
  },
};

async function language({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'zh') notFound();
  return lang;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await language(props);
  const { title, description } = copy[lang];
  const url = pageUrl(lang, '/demo');
  return {
    title: title + ' | PhotoAgent',
    description,
    icons: { icon: ICON_SRC },
    alternates: {
      canonical: url,
      languages: {
        en: pageUrl('en', '/demo'),
        'zh-CN': pageUrl('zh', '/demo'),
        'x-default': pageUrl('en', '/demo'),
      },
    },
    openGraph: { title, description, url, images: [OG_IMAGE] },
  };
}

export default async function Demo(props: Props) {
  const lang = await language(props);
  const zh = lang === 'zh';
  const t = copy[lang];
  const dict = await getDictionary(lang);
  return (
    <div className="pa-root min-h-screen">
      <div className="mx-auto max-w-5xl px-5 pb-16">
        <header className="flex items-center gap-3 py-6">
          <a href={pageUrl(lang)} className="flex items-center gap-2 text-xl font-bold">
            <Image src={ICON_SRC} width={40} height={40} alt="" className="rounded-xl" />
            PhotoAgent
          </a>
          <a className="ml-auto text-sm underline" href={pageUrl(zh ? 'en' : 'zh', '/demo')}>
            {zh ? 'English' : '简体中文'}
          </a>
          <ThemeToggle label={zh ? '切换深浅主题' : 'Switch light or dark mode'} />
        </header>
        <main>
          <div className="py-10">
            <p className="pa-kicker">PhotoAgent · {zh ? '相册搜索实测' : 'Photo search test'}</p>
            <h1 className="pa-h1 mt-4 max-w-3xl">{t.title}</h1>
            <p className="pa-lead mt-5">{t.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <AppStoreButton dict={dict.appStore} placement="demo" />
              <a className="font-semibold underline" href="#samples">
                {zh ? '下载测试图片' : 'Download samples'} ↓
              </a>
            </div>
          </div>
          <div id="requests" className="scroll-mt-5 border-y border-(--pa-card-border) py-8">
            <SearchExamples zh={zh} />
          </div>
          <section className="max-w-3xl space-y-4 pt-10 leading-relaxed">
            <h2 className="pa-h2">{t.method}</h2>
            {t.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
            <a
              className="inline-block underline"
              href={guidePath('delete-old-screenshots', lang) + '#sample'}
            >
              {t.guide} →
            </a>
          </section>
          <section id="samples" className="mt-10 max-w-3xl scroll-mt-5 space-y-4 leading-relaxed">
            <h2 className="pa-h2">{t.try}</h2>
            <p>{t.steps}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <a className="pa-clay p-5 font-semibold underline" href="/photoagent/demo/japan.zip" download>
                {t.travel} ↓ ZIP
              </a>
              <a
                className="pa-clay p-5 font-semibold underline"
                href="/photoagent/screenshot-samples.zip"
                download
              >
                {t.screens} ↓ ZIP
              </a>
            </div>
            <p className="text-sm text-(--pa-secondary)">{t.credits}</p>
            <details>
              <summary className="cursor-pointer font-semibold">
                {zh ? '模拟器导入方法' : 'Simulator instructions'}
              </summary>
              <p className="mt-3">{t.simulator}</p>
              <p className="mt-3">{t.travel}</p>
              <code className="break-words text-sm">xcrun simctl addmedia booted *.jpg</code>
              <p className="mt-3">{t.screens}</p>
              <code className="break-words text-sm">xcrun simctl addmedia booted *.png *.jpg</code>
            </details>
            <a className="inline-block underline" href={pageUrl(lang, '#guides')}>
              {t.more} →
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
