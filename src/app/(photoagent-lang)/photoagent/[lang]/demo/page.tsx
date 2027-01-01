import '@/components/photoagent/photoagent.css';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/photoagent/Breadcrumbs';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AppStoreButton from '@/components/photoagent/AppStoreButton';
import ThemeToggle from '@/components/photoagent/ThemeToggle';
import SearchExamples from '@/components/photoagent/SearchExamples';
import { getDictionary } from '@/components/photoagent/get-dictionary';
import { guidePath } from '@/components/photoagent/guides';
import {
  ICON_SRC,
  OG_IMAGE,
  pageUrl,
  supportUrl,
  LANGUAGE_NAMES,
  HREFLANG,
  isLocale,
} from '@/components/photoagent/site';

import { demoLocales, hasDemo } from '@/components/photoagent/examples';
import { comparisonPath } from '@/components/photoagent/comparison';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return demoLocales.map((lang) => ({ lang }));
}

const copy = {
  pt: {
    title: 'Como encontrar fotos no iPhone por data e local sem enviar as imagens para a nuvem?',
    description:
      'No PhotoAgent, a busca por Tóquio encontrou 4 fotos. Ao incluir março de 2016, sobraram 3. Veja as buscas originais em inglês e chinês e repita o teste com as mesmas imagens.',
    method: 'Como fizemos o teste',
    notes: [
      'Em 25 de dezembro de 2026, testamos as fotos de viagem na versão de desenvolvimento 1.1.1 do PhotoAgent em um simulador de iPhone 18 Pro com iOS 27.0. O teste de capturas de tela foi feito antes, em um simulador de iPhone 17 Pro com iOS 26.5. Esta página mostra resultados salvos e não acessa sua biblioteca.',
      'Das 8 fotos do Wikimedia Commons (CC0), 7 são de março e abril de 2016. A foto das cerejeiras no Parque Ueno, em Tóquio, é de abril de 2014. Por isso, ela sai da lista quando você inclui o mês e o ano da viagem.',
      'Mantivemos as datas originais e adicionamos as coordenadas indicadas no Wikimedia Commons. Reduzimos as imagens e recortamos uma delas. A busca combina datas e coordenadas. Uma foto sem localização pode ficar de fora, mesmo que mostre um ponto turístico conhecido.',
      'O segundo pacote contém 7 PNGs marcados como capturas de tela e 3 JPEGs gerados para o teste. Seis capturas são de 2024 e uma é de setembro de 2026. O filtro de 365 dias depende da data da busca.',
    ],
    try: 'Repita a busca no seu iPhone',
    steps:
      'Descompacte um pacote por vez. Salve as imagens no app Fotos, dê acesso só a elas e aguarde a indexação. Confira se a data, a localização e a identificação das capturas foram preservadas. Não é preciso apagar nada.',
    simulator:
      'No Mac, inicie apenas um simulador. No Terminal, abra a pasta extraída e execute o comando correspondente.',
    credits:
      'Fotos de DimiTalen e Yiannis Theologos Michellis via Wikimedia Commons (CC0). Os links estão no arquivo CREDITS.txt do ZIP.',
    travel: 'Viagem ao Japão · 8 fotos reais',
    screens: 'Capturas de tela · 10 arquivos',
    more: 'Comparar apps para organizar fotos no iPhone',
    label: 'Teste de busca de fotos',
    download: 'Baixar amostras',
    instructions: 'Instruções para o simulador',
    help: 'Acesso às fotos e consultas ao Mapas da Apple (em inglês)',
    privacy:
      'O PhotoAgent analisa as fotos no iPhone sem enviá-las à nuvem. Por padrão, para identificar ruas e pontos de referência, o app envia ao Mapas da Apple as coordenadas de uma foto por área de cerca de 200 metros. Você pode desativar essa opção nos ajustes. Se o original estiver só no iCloud, pode ser necessário baixá-lo.',
  },
  es: {
    title: '¿Cómo buscar fotos en el iPhone por fecha y lugar sin subirlas a la nube?',
    description:
      'Al buscar Tokio en PhotoAgent aparecieron 4 fotos. Al añadir marzo de 2016 quedaron 3. Consulta las búsquedas originales en inglés y chino y repite la prueba con las mismas imágenes.',
    method: 'Cómo hicimos la prueba',
    notes: [
      'El 25 de diciembre de 2026 probamos las fotos de viaje con la versión de desarrollo 1.1.1 de PhotoAgent en un simulador de iPhone 18 Pro con iOS 27.0. Antes habíamos probado las capturas en un simulador de iPhone 17 Pro con iOS 26.5. Esta página muestra resultados guardados y no accede a tu fototeca.',
      'De las 8 fotos de Wikimedia Commons (CC0), 7 son de marzo y abril de 2016. La foto de los cerezos del parque de Ueno en Tokio es de abril de 2014. Por eso desaparece al añadir el mes y el año del viaje.',
      'Conservamos las fechas originales y añadimos las coordenadas de cada ficha de Wikimedia Commons. Redujimos las imágenes y recortamos una. La búsqueda combina fechas y coordenadas. Una foto sin ubicación puede quedar fuera aunque se vea un monumento conocido.',
      'El segundo paquete contiene 7 PNG marcados como capturas de pantalla y 3 JPEG generados para la prueba. Seis capturas son de 2024 y una es de septiembre de 2026. El filtro de 365 días depende de la fecha de búsqueda.',
    ],
    try: 'Repite la búsqueda en tu iPhone',
    steps:
      'Descomprime un paquete cada vez. Guarda las imágenes en Fotos, permite el acceso solo a esas imágenes y espera a que termine la indexación. Comprueba que se conservaron las fechas, las ubicaciones y las marcas de captura de pantalla. No hace falta borrar nada.',
    simulator:
      'En el Mac, inicia un solo simulador. Abre la carpeta descomprimida en Terminal y ejecuta el comando correspondiente.',
    credits:
      'Fotos de DimiTalen y Yiannis Theologos Michellis en Wikimedia Commons (CC0). Los enlaces están en el archivo CREDITS.txt del ZIP.',
    travel: 'Viaje a Japón · 8 fotos reales',
    screens: 'Capturas de pantalla · 10 archivos',
    more: 'Comparar apps para organizar fotos en el iPhone',
    label: 'Prueba de búsqueda de fotos',
    download: 'Descargar muestras',
    instructions: 'Instrucciones para el simulador',
    help: 'Acceso a las fotos y consultas a Mapas de Apple (en inglés)',
    privacy:
      'PhotoAgent analiza las fotos en el iPhone sin subirlas a la nube. Por defecto, para identificar calles y lugares de interés, la app envía a Mapas de Apple las coordenadas de una foto por cada zona de unos 200 metros. Puedes desactivar esta opción en los ajustes. Si el original solo está en iCloud, quizá tengas que descargarlo.',
  },
  en: {
    label: 'Photo search test',
    download: 'Download samples',
    instructions: 'Simulator instructions',
    help: 'Photo access and Apple Maps settings',
    privacy:
      'PhotoAgent analyzes photos on your iPhone without uploading them. To identify streets and landmarks, it sends Apple Maps the coordinates of one photo per area of about 200 meters by default. You can turn this off in Settings. Originals stored only in iCloud may need to download first.',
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
    credits:
      'Photos by DimiTalen and Yiannis Theologos Michellis, via Wikimedia Commons (CC0). Links to every original are in CREDITS.txt inside the ZIP.',
    travel: 'Japan travel · 8 real photos',
    screens: 'Screenshot cleanup · 10 files',
    guide: 'How to review old screenshots',
    more: 'All photo guides',
  },
  zh: {
    label: '相册搜索实测',
    download: '下载测试图片',
    instructions: '模拟器导入方法',
    help: '如何调整照片权限和 Apple 地图设置',
    privacy:
      'PhotoAgent 在 iPhone 上分析照片，不上传照片。为了显示街道和地标名称，应用默认从每个约 200 米范围的区域选取一张照片，将其坐标发给 Apple 地图。你可以在设置中关闭这项功能。仅存于 iCloud 的原图可能需要先下载。',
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
    credits:
      '照片作者：DimiTalen、Yiannis Theologos Michellis，来自 Wikimedia Commons（CC0）。每张原图的链接见 ZIP 内的 CREDITS.txt。',
    travel: '日本旅行 · 8 张真实照片',
    screens: '截图整理 · 10 张图片',
    guide: '怎样检查一年前的截图',
    more: '全部相册指南',
  },
};

/** Shorter than the headings, so search results show them whole. */
const metaTitles = {
  en: 'Find iPhone photos by place and month',
  zh: '试试按地点和月份找 iPhone 照片',
  pt: 'Encontrar fotos no iPhone por data e local',
  es: 'Buscar fotos en el iPhone por fecha y lugar',
};

async function language({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang) || !hasDemo(lang)) notFound();
  return lang;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await language(props);
  const { title, description } = copy[lang];
  const url = pageUrl(lang, '/demo');
  return {
    title: metaTitles[lang] + ' | PhotoAgent',
    description,
    icons: { icon: ICON_SRC },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(demoLocales.map((l) => [HREFLANG[l], pageUrl(l, '/demo')])),
        'x-default': pageUrl('en', '/demo'),
      },
    },
    openGraph: { title, description, url, images: [OG_IMAGE] },
  };
}

export default async function Demo(props: Props) {
  const lang = await language(props);
  const guidesAvailable = lang === 'zh' || lang === 'en';
  const t = copy[lang];
  const dict = await getDictionary(lang);
  return (
    <div className="pa-root min-h-screen">
      <Breadcrumbs lang={lang} title={t.title} path={pageUrl(lang, '/demo')} />
      <div className="mx-auto max-w-5xl px-5 pb-16">
        <header className="flex items-center gap-3 py-6">
          <a href={pageUrl(lang)} className="flex items-center gap-2 text-xl font-bold">
            <Image src={ICON_SRC} width={40} height={40} alt="" className="rounded-xl" />
            PhotoAgent
          </a>
          <nav aria-label={dict.footer.language} className="ml-auto flex flex-wrap justify-end gap-2 text-sm">
            {demoLocales
              .filter((l) => l !== lang)
              .map((l) => (
                <a key={l} lang={HREFLANG[l]} className="underline" href={pageUrl(l, '/demo')}>
                  {LANGUAGE_NAMES[l]}
                </a>
              ))}
          </nav>
          <ThemeToggle label={dict.navbar.theme} />
        </header>
        <main>
          <div className="py-10">
            <p className="pa-kicker">PhotoAgent · {t.label}</p>
            <h1 className="pa-h1 mt-4 max-w-3xl">{t.title}</h1>
            <p className="pa-lead mt-5">{t.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <AppStoreButton dict={dict.appStore} placement="demo" />
              <a className="font-semibold underline" href="#samples">
                {t.download} ↓
              </a>
            </div>
          </div>
          {lang === 'zh' && (
            <section id="video" className="scroll-mt-5 space-y-4 pb-10">
              <h2 className="pa-h2">1.3.0 功能演示</h2>
              <p>
                2 分 16 秒，英文界面和解说，带中文字幕。1.3.0 正在等待苹果审核，视频里标着“New in
                1.3”的功能要等新版上架才能用。
              </p>
              <video
                className="aspect-video w-full rounded-2xl"
                src="/photoagent/video/walkthrough-1.3.0-zh.mp4"
                poster="/photoagent/video/walkthrough-1.3.0-zh.webp"
                width={1280}
                height={720}
                controls
                playsInline
                preload="none"
                aria-label="PhotoAgent 1.3.0 功能演示"
              />
            </section>
          )}
          <div id="requests" className="scroll-mt-5 border-y border-(--pa-card-border) py-8">
            <SearchExamples lang={lang} travel={t.travel} screens={t.screens} />
          </div>
          <section className="max-w-3xl space-y-4 pt-10 leading-relaxed">
            <h2 className="pa-h2">{t.method}</h2>
            {t.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
            {guidesAvailable && 'guide' in t && (
              <a
                className="inline-block underline"
                href={guidePath('delete-old-screenshots', lang) + '#sample'}
              >
                {t.guide} →
              </a>
            )}
          </section>
          <section id="samples" className="mt-10 max-w-3xl scroll-mt-5 space-y-4 leading-relaxed">
            <h2 className="pa-h2">{t.try}</h2>
            <p>{t.steps}</p>
            <p>
              {t.privacy}{' '}
              <a className="underline" href={supportUrl(lang)}>{t.help}</a>
            </p>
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
              <summary className="cursor-pointer font-semibold">{t.instructions}</summary>
              <p className="mt-3">{t.simulator}</p>
              <p className="mt-3">{t.travel}</p>
              <code className="break-words text-sm">xcrun simctl addmedia booted *.jpg</code>
              <p className="mt-3">{t.screens}</p>
              <code className="break-words text-sm">xcrun simctl addmedia booted *.png *.jpg</code>
            </details>
            <a
              className="inline-block underline"
              href={guidesAvailable ? pageUrl(lang, '#guides') : comparisonPath(lang)}
            >
              {t.more} →
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
