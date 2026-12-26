import { pageUrl, type Locale } from './site';

export const comparisonLocales = ['en', 'zh', 'pt', 'es'] as const;
export type ComparisonLocale = (typeof comparisonLocales)[number];
export const hasComparison = (lang: Locale): lang is ComparisonLocale =>
  comparisonLocales.some((l) => l === lang);
export const comparisonPath = (lang: ComparisonLocale) => pageUrl(lang, '/compare');
export const comparisonDate = '2026-12-26';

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
