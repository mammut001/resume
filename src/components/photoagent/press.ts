import { pageUrl, type Locale } from './site';

export const pressLocales = ['en', 'zh', 'pt', 'es'] as const;
export type PressLocale = (typeof pressLocales)[number];
export const hasPress = (lang: Locale): lang is PressLocale => pressLocales.some((l) => l === lang);
export const pressPath = (lang: PressLocale) => pageUrl(lang, '/press');
export const press = {
  en: {
    title: 'Press kit',
    intro:
      'PhotoAgent searches photos on your iPhone or iPad. Type a place and a month, compare similar shots or review old screenshots before deleting them.',
    test: 'Try it with eight travel photos',
    sample: 'Download the sample photos (ZIP)',
    steps: [
      'Unzip the files and save all eight originals to Photos. Preserve dates and locations. Give PhotoAgent access to just those eight photos and let indexing finish.',
      'Run the two searches shown in the screenshots. Four shots were taken in Tokyo. Three remain after adding March 2016. The cherry blossoms in Ueno Park were photographed in April 2014.',
      'If the counts differ, check the dates, map locations and library access. No deletion or subscription is needed.',
    ],
    images: 'Recorded searches in English',
    icon: 'App icon',
    count: 'photos',
    credit:
      'Travel photos by DimiTalen and Yiannis Theologos Michellis via Wikimedia Commons (CC0). Original links are in CREDITS.txt in the ZIP.',
    contact: 'Contact',
    price:
      'Annual Pro includes a 7-day trial for eligible new subscribers. A lifetime purchase is also available.',
  },
  zh: {
    title: '媒体资料',
    intro:
      'PhotoAgent 在 iPhone 和 iPad 上分析照片。输入地点和月份找旅行照，比较相似照片，或在删除旧截图前逐张核对。',
    test: '用 8 张旅行照复现搜索',
    sample: '下载旅行样本（ZIP）',
    steps: [
      '解压后将 8 张原图存入照片，保留拍摄时间和位置。只授权 PhotoAgent 读取这 8 张照片，等待索引完成。',
      '依次输入截图中的两条搜索词。东京拍摄的照片有 4 张，限定为 2016 年 3 月后剩 3 张。上野公园的樱花拍摄于 2014 年 4 月。',
      '结果数量不同时，请核对拍摄日期、地图位置和授权范围。整个测试无需删除照片或订阅。',
    ],
    images: '中文搜索实测',
    icon: '应用图标',
    count: '张',
    credit:
      '旅行照片由 DimiTalen 和 Yiannis Theologos Michellis 通过 Wikimedia Commons 提供（CC0）。压缩包内的 CREDITS.txt 列有原图链接。',
    contact: '联系开发者',
    price: '符合条件的新订阅用户可免费试用年订阅 7 天，也可选择一次性买断。',
  },
  pt: {
    title: 'Kit de imprensa',
    intro:
      'O PhotoAgent analisa as fotos no iPhone ou iPad. Busque por lugar e mês, compare fotos parecidas ou revise capturas de tela antes de apagar.',
    test: 'Faça o teste com 8 fotos de viagem',
    sample: 'Baixar as fotos (ZIP)',
    steps: [
      'Extraia os arquivos e salve os 8 originais no Fotos com as datas e os locais intactos. Dê ao PhotoAgent acesso apenas a essas fotos e aguarde a indexação.',
      'Repita as duas buscas em inglês das capturas. Há 4 fotos de Tóquio e 3 de Tóquio em março de 2016. A foto das cerejeiras no Parque Ueno é de abril de 2014.',
      'Se os números forem diferentes, confira as datas, os locais e as permissões. O teste dispensa assinatura e você pode manter todas as fotos.',
    ],
    images: 'Capturas das buscas em inglês',
    icon: 'Ícone do app',
    count: 'fotos',
    credit:
      'Fotos de DimiTalen e Yiannis Theologos Michellis via Wikimedia Commons (CC0). Os links originais estão no arquivo CREDITS.txt do ZIP.',
    contact: 'Contato',
    price:
      'O plano anual oferece 7 dias de teste grátis para novos assinantes elegíveis. Também há uma opção de compra vitalícia.',
  },
  es: {
    title: 'Kit de prensa',
    intro:
      'PhotoAgent analiza las fotos en el iPhone o iPad. Busca por lugar y mes, compara fotos parecidas o revisa capturas de pantalla antes de borrarlas.',
    test: 'Haz la prueba con 8 fotos de viaje',
    sample: 'Descargar las fotos (ZIP)',
    steps: [
      'Descomprime el archivo y guarda los 8 originales en Fotos con sus fechas y ubicaciones. Permite que PhotoAgent acceda solo a esas fotos y espera a que termine de indexarlas.',
      'Repite las dos búsquedas en inglés de las capturas. Hay 4 fotos de Tokio y 3 de Tokio en marzo de 2016. La foto de los cerezos del parque Ueno se tomó en abril de 2014.',
      'Si las cifras cambian, comprueba las fechas, las ubicaciones y los permisos. Puedes hacer la prueba sin suscribirte ni borrar fotos.',
    ],
    images: 'Capturas de las búsquedas en inglés',
    icon: 'Icono de la app',
    count: 'fotos',
    credit:
      'Fotos de DimiTalen y Yiannis Theologos Michellis en Wikimedia Commons (CC0). El archivo CREDITS.txt del ZIP incluye los enlaces originales.',
    contact: 'Contacto',
    price:
      'El plan anual incluye 7 días de prueba gratis para nuevos suscriptores que cumplan los requisitos. También hay una compra de por vida.',
  },
};
