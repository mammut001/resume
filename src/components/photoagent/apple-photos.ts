import type { Locale } from './site';

/**
 * Apple Photos next to PhotoAgent on the compare page. Apple's side comes from its iPhone User Guide and support
 * pages, read on December 28, 2026; PhotoAgent's side from the app and dictionaries/*.ts.
 */
export const applePhotosSource = 'https://support.apple.com/guide/iphone/search-for-photos-and-videos-iph392d77d5f/ios';

type ApplePhotosCopy = {
  title: string;
  intro: string;
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
  cost: string;
  apple: string;
  source: string;
};

export const applePhotos: Record<Locale, ApplePhotosCopy> = {
  en: {
    title: 'What does PhotoAgent add to Apple Photos?',
    intro: 'Apple Photos is already on your iPhone and may be all you need. PhotoAgent works with the same library, and is for finding a batch with one sentence and clearing it.',
    columns: ['Task', 'Apple Photos', 'PhotoAgent'],
    rows: [
      ['Search', 'Dates, places, categories, events and text in photos. Describing a photo in your own words needs Apple Intelligence, on iPhone 15 Pro or later.', 'One sentence can combine a place, a date, a kind of photo and what is in it. It works on every iPhone that runs iOS 26, in 11 languages.'],
      ['People and pets by name', 'Yes, after you name them.', 'No. Use Apple Photos for this.'],
      ['Duplicates', 'Finds duplicates and merges them into one item.', 'Groups duplicates and nearly identical shots, and marks one to keep. It does not merge them.'],
    ],
    cost: 'Cost',
    apple: 'Free, included with the iPhone.',
    source: 'Apple’s guide to searching in Photos',
  },
  zh: {
    title: '有了苹果“照片”，还需要 PhotoAgent 吗？',
    intro: '苹果“照片”是 iPhone 自带的，可能已经够用。PhotoAgent 用的是同一个照片图库，适合用一句话找出一批照片，再集中清理。',
    columns: ['要做的事', '苹果“照片”', 'PhotoAgent'],
    rows: [
      ['搜索', '可以按日期、地点、类别、活动和照片里的文字搜索。用自己的话描述照片需要 Apple 智能，机型为 iPhone 15 Pro 或更新的支持机型。', '一句话里可以同时说地点、日期、照片类型和画面内容。能运行 iOS 26 的 iPhone 都可以用，支持 11 种语言。'],
      ['按名字找人和宠物', '可以，先给他们命名。', '不支持，请用苹果“照片”。'],
      ['重复照片', '找出重复项，并合并成一张。', '把重复和几乎一样的照片分组，标出建议保留的一张，不会合并。'],
    ],
    cost: '费用',
    apple: '免费，iPhone 自带。',
    source: '苹果官方的照片搜索指南',
  },
  ja: {
    title: 'Apple の「写真」に加えて PhotoAgent を使う理由',
    intro: 'Apple の「写真」は iPhone に最初から入っていて、それで足りることもあります。PhotoAgent は同じライブラリを使い、ひと言でまとめて探して整理したいときに向いています。',
    columns: ['やりたいこと', 'Apple の「写真」', 'PhotoAgent'],
    rows: [
      ['検索', '日付、場所、カテゴリ、イベント、写真の中の文字で探せます。自分の言葉で写真を説明して探すには、iPhone 15 Pro 以降の対応機種と Apple Intelligence が必要です。', '場所、日付、写真の種類、写っているものを 1 つの文で指定できます。iOS 26 が動く iPhone で使え、11 の言語に対応しています。'],
      ['人やペットを名前で探す', '名前を付けておけば探せます。', '対応していません。Apple の「写真」を使ってください。'],
      ['重複した写真', '重複を見つけて 1 つに結合します。', '重複した写真とほぼ同じ写真をまとめ、残す 1 枚に印を付けます。結合はしません。'],
    ],
    cost: '料金',
    apple: '無料。iPhone に付属しています。',
    source: 'Apple の写真検索ガイド（英語）',
  },
  ko: {
    title: 'Apple 사진 앱이 있는데 PhotoAgent가 필요할까요?',
    intro: 'Apple 사진 앱은 iPhone에 기본으로 들어 있고, 그것만으로 충분할 수 있습니다. PhotoAgent는 같은 보관함을 사용하며, 한 문장으로 여러 장을 찾아 한꺼번에 정리할 때 알맞습니다.',
    columns: ['할 일', 'Apple 사진 앱', 'PhotoAgent'],
    rows: [
      ['검색', '날짜, 장소, 카테고리, 이벤트, 사진 속 글자로 찾습니다. 자신의 말로 사진을 설명해 찾으려면 iPhone 15 Pro 이후 지원 기종과 Apple Intelligence가 필요합니다.', '장소, 날짜, 사진 종류, 사진에 담긴 것을 한 문장에 함께 말할 수 있습니다. iOS 26을 쓰는 iPhone이면 되고, 11개 언어를 지원합니다.'],
      ['이름으로 사람과 반려동물 찾기', '이름을 지정해 두면 됩니다.', '지원하지 않습니다. Apple 사진 앱을 쓰세요.'],
      ['중복 사진', '중복된 항목을 찾아 하나로 병합합니다.', '중복되거나 거의 같은 사진을 묶고 남길 한 장을 표시합니다. 병합하지는 않습니다.'],
    ],
    cost: '비용',
    apple: '무료이며 iPhone에 포함되어 있습니다.',
    source: 'Apple의 사진 검색 안내(영어)',
  },
  es: {
    title: '¿Qué añade PhotoAgent a Fotos de Apple?',
    intro: 'Fotos de Apple ya viene en tu iPhone y quizá te baste. PhotoAgent usa la misma fototeca y sirve para encontrar un grupo de fotos con una frase y limpiarlo.',
    columns: ['Tarea', 'Fotos de Apple', 'PhotoAgent'],
    rows: [
      ['Buscar', 'Fechas, lugares, categorías, eventos y texto en las fotos. Para describir una foto con tus palabras hace falta Apple Intelligence, en un iPhone 15 Pro o posterior compatible.', 'Una sola frase puede combinar lugar, fecha, tipo de foto y lo que aparece en ella. Funciona en cualquier iPhone con iOS 26, en 11 idiomas.'],
      ['Personas y mascotas por su nombre', 'Sí, después de ponerles nombre.', 'No. Usa Fotos de Apple para esto.'],
      ['Duplicados', 'Encuentra duplicados y los fusiona en uno.', 'Agrupa duplicados y fotos casi iguales, y marca cuál conservar. No las fusiona.'],
    ],
    cost: 'Precio',
    apple: 'Gratis, incluida en el iPhone.',
    source: 'Guía de Apple para buscar en Fotos (en inglés)',
  },
  pt: {
    title: 'O que o PhotoAgent acrescenta ao Fotos da Apple?',
    intro: 'O Fotos da Apple já vem no iPhone e pode ser suficiente. O PhotoAgent usa a mesma fototeca e serve para encontrar um grupo de fotos com uma frase e fazer a limpeza.',
    columns: ['Tarefa', 'Fotos da Apple', 'PhotoAgent'],
    rows: [
      ['Buscar', 'Datas, lugares, categorias, eventos e texto nas fotos. Para descrever uma foto com suas palavras é preciso ter a Apple Intelligence, em um iPhone 15 Pro ou posterior compatível.', 'Uma única frase pode juntar lugar, data, tipo de foto e o que aparece nela. Funciona em qualquer iPhone com iOS 26, em 11 idiomas.'],
      ['Pessoas e pets pelo nome', 'Sim, depois de dar nome a eles.', 'Não. Use o Fotos da Apple para isso.'],
      ['Duplicatas', 'Encontra duplicatas e as combina em um só item.', 'Agrupa duplicatas e fotos quase iguais e marca qual manter. Não combina as fotos.'],
    ],
    cost: 'Preço',
    apple: 'Grátis, já vem no iPhone.',
    source: 'Guia da Apple para buscar no Fotos (em inglês)',
  },
  fr: {
    title: 'Qu’apporte PhotoAgent par rapport à Photos d’Apple ?',
    intro: 'Photos d’Apple est déjà sur votre iPhone et peut suffire. PhotoAgent utilise la même photothèque et sert à trouver un lot de photos en une phrase, puis à faire le tri.',
    columns: ['Tâche', 'Photos d’Apple', 'PhotoAgent'],
    rows: [
      ['Chercher', 'Dates, lieux, catégories, évènements et texte dans les photos. Pour décrire une photo avec vos mots, il faut Apple Intelligence, sur un iPhone 15 Pro ou un modèle compatible plus récent.', 'Une seule phrase peut réunir un lieu, une date, un type de photo et ce qu’on y voit. Cela marche sur tout iPhone sous iOS 26, en 11 langues.'],
      ['Personnes et animaux par leur nom', 'Oui, une fois que vous les avez nommés.', 'Non. Utilisez Photos d’Apple pour cela.'],
      ['Doublons', 'Trouve les doublons et les fusionne en un seul élément.', 'Regroupe les doublons et les photos presque identiques, et marque celle à garder. Il ne les fusionne pas.'],
    ],
    cost: 'Prix',
    apple: 'Gratuit, inclus avec l’iPhone.',
    source: 'Guide d’Apple pour chercher dans Photos (en anglais)',
  },
};
