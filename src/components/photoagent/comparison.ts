import { pageUrl, type Locale } from './site';

export const comparisonLocales = ['en', 'zh', 'pt', 'es'] as const;
export type ComparisonLocale = (typeof comparisonLocales)[number];
export const hasComparison = (lang: Locale): lang is ComparisonLocale =>
  comparisonLocales.some((l) => l === lang);
export const comparisonPath = (lang: ComparisonLocale) => pageUrl(lang, '/compare');
/** When the page last changed. Prices and requirements were last checked on 2026-12-26. */
export const comparisonDate = '2026-12-28';

export const comparison = {
  en: {
    title: 'Apple Photos, HashPhotos or PhotoAgent for iPhone?',
    intro:
      'Start with the task. Apple Photos can merge duplicates, HashPhotos saves a search as a smart album, and PhotoAgent lets you describe a batch to review.',
    tasks: [
      [
        'Merge two copies',
        'In Apple Photos, open Collections, then Utilities and Duplicates. Review a pair before you merge it. The collection only appears when Photos has found duplicates.',
      ],
      [
        'Keep an album up to date',
        'In HashPhotos, save a search filter as a smart album. As new photos match, they appear automatically. Open the album in HashPhotos to see it.',
      ],
      [
        'Review a batch before deleting',
        'In PhotoAgent, ask for “screenshots older than a year”. Check dates, leave receipts out of the selection and confirm only the items you want to delete.',
      ],
    ],
    proof: 'Try the same eight photos',
    result:
      'In the recorded English search, Tokyo returned four photos. Adding March 2016 excluded a cherry blossom photo taken in April 2014. The other three remained.',
    sample: 'Download the travel photos (ZIP)',
    note: 'PhotoAgent team · Product guides checked on December 26, 2026. The sample shows PhotoAgent only.',
    label: 'Official guide',
    more: 'See the recorded searches',
  },
  zh: {
    title: '苹果照片、HashPhotos 和 PhotoAgent 怎么选？',
    intro:
      '要合并重复项，可以先用苹果照片。需要自动更新的智能相簿，可以试试 HashPhotos。想用一句话筛出一批照片再逐张审核，可以用 PhotoAgent。',
    tasks: [
      [
        '合并同一张照片的多个副本',
        '在苹果照片的“精选集”中找到“更多项目”里的“重复项目”，核对后点合并。系统检测到重复内容时才会显示这个入口。',
      ],
      [
        '让相簿随照片库自动更新',
        '在 HashPhotos 中把搜索条件保存为智能相簿。新加入的照片符合条件就会自动出现。这个相簿需要在 HashPhotos 里查看。',
      ],
      [
        '筛选旧截图，保留重要票据',
        '在 PhotoAgent 里搜“一年前的截图”。先检查日期，从待删除列表中移出票据和凭证，再确认要删除的项目。',
      ],
    ],
    proof: '用同一组旅行照试试',
    result:
      '实测中先搜“东京的照片”，得到 4 张。加上“2016 年 3 月”后，2014 年 4 月拍的樱花照被排除，剩下 3 张。',
    sample: '下载旅行样本（ZIP）',
    note: 'PhotoAgent 团队于 2026 年 12 月 26 日查阅各产品指南。旅行样本仅展示 PhotoAgent 的搜索结果。',
    label: '官方指南',
    more: '查看搜索实测',
  },
  pt: {
    title: 'Fotos da Apple, HashPhotos ou PhotoAgent no iPhone?',
    intro:
      'Para combinar duplicatas, comece pelo Fotos da Apple. Para manter um álbum atualizado, experimente o HashPhotos. Para revisar várias capturas com um pedido, use o PhotoAgent.',
    tasks: [
      [
        'Combinar cópias da mesma foto',
        'No Fotos da Apple, abra Coleções, procure Mais Itens e entre em Duplicatas. Confira o par antes de combinar. Essa coleção só aparece quando o Fotos detecta duplicatas.',
      ],
      [
        'Manter um álbum sempre atualizado',
        'No HashPhotos, salve um filtro de busca como álbum inteligente. Novas fotos que atendem ao filtro entram automaticamente. O álbum fica disponível dentro do HashPhotos.',
      ],
      [
        'Limpar capturas sem perder recibos',
        'Peça “capturas de tela de mais de um ano” no PhotoAgent. Confira as datas, tire os recibos da seleção e confirme o que deseja apagar.',
      ],
    ],
    proof: 'Teste com 8 fotos de viagem',
    result:
      'Na busca gravada em inglês, apareceram 4 fotos de Tóquio. Ao limitar a busca a março de 2016, sobraram 3. A foto das cerejeiras era de abril de 2014.',
    sample: 'Baixar as fotos da viagem (ZIP)',
    note: 'Equipe do PhotoAgent · Guias consultados em 26 de dezembro de 2026. O exemplo mostra apenas o PhotoAgent.',
    label: 'Guia oficial',
    more: 'Ver o exemplo de Tóquio',
  },
  es: {
    title: '¿Fotos de Apple, HashPhotos o PhotoAgent para el iPhone?',
    intro:
      'Para fusionar duplicados, empieza por Fotos de Apple. Para mantener un álbum actualizado, prueba HashPhotos. Para revisar capturas con una sola petición, usa PhotoAgent.',
    tasks: [
      [
        'Fusionar dos copias de la misma foto',
        'En Fotos de Apple, abre Colecciones y busca Duplicados en Otros elementos. Revisa las dos copias antes de fusionarlas. La colección solo aparece cuando Fotos detecta duplicados.',
      ],
      [
        'Mantener un álbum actualizado',
        'En HashPhotos, guarda un filtro de búsqueda como álbum inteligente. Las fotos nuevas que cumplan los criterios aparecerán automáticamente. El álbum se consulta dentro de HashPhotos.',
      ],
      [
        'Limpiar capturas sin perder recibos',
        'Pide “capturas de pantalla de hace más de un año” en PhotoAgent. Revisa las fechas, quita los recibos de la selección y confirma qué quieres borrar.',
      ],
    ],
    proof: 'Haz la prueba con 8 fotos de viaje',
    result:
      'La búsqueda grabada en inglés encontró 4 fotos de Tokio. Al limitarla a marzo de 2016, quedaron 3. La foto de los cerezos se había tomado en abril de 2014.',
    sample: 'Descargar las fotos del viaje (ZIP)',
    note: 'Equipo de PhotoAgent · Guías consultadas el 26 de diciembre de 2026. El ejemplo solo muestra PhotoAgent.',
    label: 'Guía oficial',
    more: 'Ver el ejemplo de Tokio',
  },
} as const;

/** App Store pages the pricing section is based on. Prices are the US listing on 2026-12-26. */
export const cleanerSources = {
  cleanup: 'https://apps.apple.com/us/app/cleanup-phone-storage-cleaner/id1510944943',
  cleanmyphone: 'https://apps.apple.com/us/app/cleanmy-phone-cleanup-storage/id1277110040',
  swipewipe: 'https://apps.apple.com/us/app/swipewipe-photo-cleaner/id1583884012',
} as const;

type CleanerId = keyof typeof cleanerSources | 'photoagent';
type CleanerCopy = {
  title: string;
  intro: string;
  columns: readonly [string, string, string, string];
  rows: readonly { id: CleanerId; name: string; pick: string; pay: string; ios: string }[];
  note: string;
};

export const cleaners: Record<ComparisonLocale, CleanerCopy> = {
  en: {
    title: 'Cleanup, CleanMyPhone, Swipewipe or PhotoAgent: how do you pay?',
    intro:
      'PhotoAgent has no weekly subscription. Pro is a yearly plan with a 1-week free trial, or a one-time purchase. The other three do more than photos or work in a different way, so pick by the job.',
    columns: ['App', 'Pick it if', 'Paid plans', 'Needs'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: 'You want to describe photos in a sentence, check the matches, then delete.', pay: 'Yearly ($14.99) or one-time purchase ($29.99). No weekly plan.', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: 'You also want to clean up contacts and email, or compress videos.', pay: 'Weekly ($5.95 to $11.99) or lifetime.', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: 'You want a scan for blurry photos, duplicates and similar contacts.', pay: 'Monthly ($7.99) or yearly ($36.99).', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: 'You like going through your library month by month, one swipe at a time.', pay: 'Weekly ($3.99 to $9.99) or yearly ($29.99). Has ads.', ios: 'iOS 18' },
    ],
    note: 'Written by the PhotoAgent team. Plans and prices come from the US App Store pages on December 26, 2026. They change and differ by country, so check the App Store before you buy.',
  },
  zh: {
    title: 'Cleanup、CleanMyPhone、Swipewipe 和 PhotoAgent 怎么收费？',
    intro:
      'PhotoAgent 没有周订阅。Pro 可以按年付，先免费试用 1 周，也可以一次买断。另外三款有的不只清理照片，有的用法不同，按你要做的事来选。',
    columns: ['App', '适合谁', '付费方式', '系统要求'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: '想用一句话找出照片，核对后再删。', pay: '按年付（$14.99）或一次买断（$29.99），没有周订阅。', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: '还想清理通讯录和邮件，或压缩视频。', pay: '按周付（$5.95 至 $11.99）或终身。', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: '想扫描模糊照片、重复照片和相似联系人。', pay: '按月付（$7.99）或按年付（$36.99）。', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: '喜欢按月份一张张滑着整理。', pay: '按周付（$3.99 至 $9.99）或按年付（$29.99），有广告。', ios: 'iOS 18' },
    ],
    note: '由 PhotoAgent 团队撰写。付费方式和价格来自 2026 年 12 月 26 日的美区 App Store 页面，会变动，各地区也不同，购买前请以 App Store 为准。',
  },
  pt: {
    title: 'Cleanup, CleanMyPhone, Swipewipe ou PhotoAgent: como cada um cobra?',
    intro:
      'O PhotoAgent não tem assinatura semanal. O Pro é anual, com 1 semana de teste grátis, ou uma compra única. Os outros três fazem mais do que fotos ou funcionam de outro jeito, então escolha pela tarefa.',
    columns: ['App', 'Escolha se', 'Planos pagos', 'Requer'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: 'Você quer descrever as fotos em uma frase, conferir e só então apagar.', pay: 'Anual (US$ 14,99) ou compra única (US$ 29,99). Sem plano semanal.', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: 'Você também quer limpar contatos e e-mails ou comprimir vídeos.', pay: 'Semanal (US$ 5,95 a US$ 11,99) ou vitalício.', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: 'Você quer procurar fotos borradas, duplicatas e contatos parecidos.', pay: 'Mensal (US$ 7,99) ou anual (US$ 36,99).', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: 'Você gosta de rever a fototeca mês a mês, deslizando foto por foto.', pay: 'Semanal (US$ 3,99 a US$ 9,99) ou anual (US$ 29,99). Tem anúncios.', ios: 'iOS 18' },
    ],
    note: 'Texto da equipe do PhotoAgent. Planos e preços das páginas da App Store dos EUA em 26 de dezembro de 2026. Eles mudam e variam por país; confira na App Store antes de comprar.',
  },
  es: {
    title: 'Cleanup, CleanMyPhone, Swipewipe o PhotoAgent: ¿cómo se paga cada una?',
    intro:
      'PhotoAgent no tiene suscripción semanal. Pro es un plan anual con 1 semana de prueba gratis, o una compra única. Las otras tres hacen más cosas además de fotos o funcionan de otra manera, así que elige según la tarea.',
    columns: ['App', 'Elígela si', 'Planes de pago', 'Requiere'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: 'Quieres describir las fotos con una frase, revisarlas y luego borrar.', pay: 'Anual (14,99 USD) o compra única (29,99 USD). Sin plan semanal.', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: 'También quieres limpiar contactos y correo, o comprimir vídeos.', pay: 'Semanal (5,95 a 11,99 USD) o de por vida.', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: 'Quieres buscar fotos borrosas, duplicados y contactos parecidos.', pay: 'Mensual (7,99 USD) o anual (36,99 USD).', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: 'Te gusta repasar la fototeca mes a mes, deslizando foto por foto.', pay: 'Semanal (3,99 a 9,99 USD) o anual (29,99 USD). Tiene anuncios.', ios: 'iOS 18' },
    ],
    note: 'Escrito por el equipo de PhotoAgent. Los planes y precios son los de las páginas del App Store de EE. UU. el 26 de diciembre de 2026. Cambian y varían según el país; compruébalos en el App Store antes de comprar.',
  },
};
