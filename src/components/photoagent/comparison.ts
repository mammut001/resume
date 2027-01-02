import { pageUrl, type Locale } from './site';

export const comparisonPath = (lang: Locale) => pageUrl(lang, '/compare');
/** When the page last changed. Prices and requirements were last checked on 2026-12-26, Apple's guides on 2026-12-28. */
export const comparisonDate = '2027-01-01';

export const comparison = {
  en: {
    title: 'Which iPhone photo organizer fits you? Apple Photos, HashPhotos or PhotoAgent',
    intro:
      'Use Apple Photos to merge duplicates or HashPhotos to keep a smart album up to date. In PhotoAgent, search for “photos in Tokyo in March 2016”, review the matches and add your picks to an album.',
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
    searches: 'Recorded searches in PhotoAgent',
    filters:
      'The Tokyo search includes cherry blossoms photographed in April 2014. The March 2016 search includes a view of Mount Fuji taken outside Tokyo. Only three photos match both filters.',
    result:
      'In the recorded English search, Tokyo returned four photos. Adding March 2016 excluded a cherry blossom photo taken in April 2014. The other three remained.',
    sample: 'Download the travel photos (ZIP)',
    note: 'PhotoAgent team · Product guides checked on December 26, 2026. The sample shows PhotoAgent only.',
    label: 'Official guide',
    more: 'See the recorded searches',
  },
  zh: {
    title: 'iPhone 照片管理软件怎么选？苹果照片、HashPhotos 和 PhotoAgent',
    intro:
      '苹果照片可以合并重复项，HashPhotos 可以让智能相簿自动更新。想整理某次旅行的照片？在 PhotoAgent 里搜“2016 年 3 月在东京拍的照片”，核对结果，选中想保留的照片加入相册。',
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
    searches: 'PhotoAgent 搜索实测',
    filters:
      '只搜东京，会多出一张 2014 年 4 月拍的樱花照。只搜 2016 年 3 月，会多出一张在东京以外拍的富士山照片。同时限定时间和地点，才是这次旅行的 3 张东京照片。',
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
      'Use o Fotos da Apple para combinar duplicatas ou o HashPhotos para manter um álbum inteligente atualizado. No PhotoAgent, busque fotos de Tóquio em março de 2016, confira os resultados e adicione as que quiser a um álbum.',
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
    searches: 'Buscas reais no PhotoAgent em inglês',
    filters:
      'A busca por Tóquio inclui uma foto das cerejeiras de abril de 2014. A busca por março de 2016 inclui uma foto do Monte Fuji tirada fora de Tóquio. Só três fotos atendem aos dois critérios.',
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
      'Usa Fotos de Apple para fusionar duplicados o HashPhotos para mantener un álbum inteligente actualizado. En PhotoAgent, busca fotos de Tokio de marzo de 2016, revisa los resultados y añade las que elijas a un álbum.',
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
    searches: 'Búsquedas reales en PhotoAgent en inglés',
    filters:
      'La búsqueda por Tokio incluye una foto de los cerezos de abril de 2014. La búsqueda por marzo de 2016 incluye una foto del monte Fuji tomada fuera de Tokio. Solo tres fotos cumplen ambos criterios.',
    result:
      'La búsqueda grabada en inglés encontró 4 fotos de Tokio. Al limitarla a marzo de 2016, quedaron 3. La foto de los cerezos se había tomado en abril de 2014.',
    sample: 'Descargar las fotos del viaje (ZIP)',
    note: 'Equipo de PhotoAgent · Guías consultadas el 26 de diciembre de 2026. El ejemplo solo muestra PhotoAgent.',
    label: 'Guía oficial',
    more: 'Ver el ejemplo de Tokio',
  },
  ja: {
    title: 'Apple の「写真」、HashPhotos、PhotoAgent：iPhone ではどれを使う？',
    intro:
      '重複項目の結合には Apple の「写真」、自動更新されるスマートアルバムには HashPhotos が便利です。PhotoAgent では「2016 年 3 月に東京で撮った写真」と検索して、結果から選んだ写真をアルバムに追加できます。',
    tasks: [
      [
        '同じ写真のコピーを結合する',
        'Apple の「写真」で「コレクション」を開き、「ユーティリティ」の「重複項目」をタップします。内容を確かめてから結合してください。重複がないときは表示されません。',
      ],
      [
        'アルバムを自動で更新する',
        'HashPhotos では、検索条件をスマートアルバムとして保存できます。条件に合う新しい写真は自動で加わります。このアルバムは HashPhotos の中で見ます。',
      ],
      [
        '古いスクリーンショットを確認して消す',
        'PhotoAgent で「1年以上前のスクリーンショット」と頼みます。日付を確かめ、レシートなどを選択から外し、削除するものだけを確定します。',
      ],
    ],
    proof: '同じ 8 枚の写真で試す',
    searches: 'PhotoAgent での検索結果（英語）',
    filters:
      '東京だけで検索すると、2014年4月の桜の写真も含まれます。2016年3月だけなら、東京以外で撮った富士山の写真も含まれます。両方の条件に合うのは3枚です。',
    result:
      '英語で記録した検索では、「東京」で 4 枚見つかりました。「2016年3月」を加えると、2014年4月に撮った桜の写真が外れ、3 枚になりました。',
    sample: '旅行写真をダウンロード（ZIP）',
    note: 'PhotoAgent チーム · 各製品のガイドは 2026年12月26日と28日に確認しました。サンプルは PhotoAgent の結果だけを示しています。',
    label: '公式ガイド',
    more: '検索の記録を見る（英語）',
  },
  ko: {
    title: 'Apple 사진 앱, HashPhotos, PhotoAgent: iPhone에서 무엇을 쓸까요?',
    intro:
      '중복 사진은 Apple 사진 앱에서 병합하고, 자동으로 업데이트되는 스마트 앨범은 HashPhotos에서 만들 수 있습니다. PhotoAgent에서는 “2016년 3월 도쿄에서 찍은 사진”을 검색한 뒤 원하는 사진을 골라 앨범에 추가할 수 있습니다.',
    tasks: [
      [
        '같은 사진의 사본 병합하기',
        'Apple 사진 앱에서 ‘모음’을 열고 ‘기타’의 ‘중복된 항목’을 탭하세요. 내용을 확인한 뒤 병합합니다. 중복이 없으면 이 항목이 보이지 않습니다.',
      ],
      [
        '앨범을 자동으로 업데이트하기',
        'HashPhotos에서는 검색 조건을 스마트 앨범으로 저장할 수 있습니다. 조건에 맞는 새 사진이 자동으로 나타납니다. 이 앨범은 HashPhotos 안에서 봅니다.',
      ],
      [
        '오래된 스크린샷을 확인하고 지우기',
        'PhotoAgent에 “1년 넘은 스크린샷”이라고 요청하세요. 날짜를 확인하고 영수증은 선택에서 뺀 다음, 지울 것만 확정합니다.',
      ],
    ],
    proof: '같은 사진 8장으로 해 보기',
    searches: 'PhotoAgent 검색 결과(영어)',
    filters:
      '도쿄만 검색하면 2014년 4월에 찍은 벚꽃 사진도 나옵니다. 2016년 3월만 검색하면 도쿄 밖에서 찍은 후지산 사진도 나옵니다. 두 조건을 모두 만족하는 사진은 3장입니다.',
    result:
      '영어로 기록한 검색에서 ‘도쿄’는 사진 4장을 찾았습니다. ‘2016년 3월’을 더하자 2014년 4월에 찍은 벚꽃 사진이 빠지고 3장이 남았습니다.',
    sample: '여행 사진 다운로드(ZIP)',
    note: 'PhotoAgent 팀 · 각 제품 안내는 2026년 12월 26일과 28일에 확인했습니다. 샘플은 PhotoAgent 결과만 보여 줍니다.',
    label: '공식 안내',
    more: '기록된 검색 보기(영어)',
  },
  fr: {
    title: 'Photos d’Apple, HashPhotos ou PhotoAgent sur iPhone ?',
    intro:
      'Photos d’Apple permet de fusionner les doublons et HashPhotos de tenir un album intelligent à jour. Dans PhotoAgent, recherchez les photos prises à Tokyo en mars 2016, puis ajoutez celles de votre choix à un album.',
    tasks: [
      [
        'Fusionner deux copies',
        'Dans Photos d’Apple, touchez Collections, puis Autres et Doublons. Vérifiez les copies avant de les fusionner. La collection n’apparaît que si Photos a trouvé des doublons.',
      ],
      [
        'Garder un album à jour',
        'Dans HashPhotos, enregistrez un filtre de recherche comme album intelligent. Les nouvelles photos qui correspondent s’y ajoutent toutes seules. L’album se consulte dans HashPhotos.',
      ],
      [
        'Vérifier un lot avant de supprimer',
        'Dans PhotoAgent, demandez « captures d’écran de plus d’un an ». Vérifiez les dates, retirez les reçus de la sélection et ne confirmez que ce que vous voulez supprimer.',
      ],
    ],
    proof: 'Essayez avec les mêmes huit photos',
    searches: 'Recherches effectuées dans PhotoAgent en anglais',
    filters:
      'La recherche sur Tokyo inclut une photo de cerisiers prise en avril 2014. Celle de mars 2016 inclut une vue du mont Fuji prise hors de Tokyo. Seules trois photos répondent aux deux critères.',
    result:
      'Dans la recherche enregistrée en anglais, Tokyo donnait quatre photos. En ajoutant mars 2016, la photo des cerisiers prise en avril 2014 a disparu, et trois sont restées.',
    sample: 'Télécharger les photos de voyage (ZIP)',
    note: 'Équipe PhotoAgent · Guides consultés les 26 et 28 décembre 2026. L’exemple ne montre que PhotoAgent.',
    label: 'Guide officiel',
    more: 'Voir les recherches enregistrées (en anglais)',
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

export const cleaners: Record<Locale, CleanerCopy> = {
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
  ja: {
    title: 'Cleanup、CleanMyPhone、Swipewipe、PhotoAgent の料金の違い',
    intro:
      'PhotoAgent に週単位のサブスクリプションはありません。Pro は 1 週間の無料トライアル付きの年額プランか、買い切りです。ほかの 3 つは写真以外にも対応していたり、使い方が違ったりするので、やりたいことで選んでください。',
    columns: ['App', 'こんな人に', '有料プラン', '必要な OS'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: '写真をひと言で探し、確認してから削除したい。', pay: '年額（$14.99）または買い切り（$29.99）。週額プランなし。', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: '連絡先やメールの整理、ビデオの圧縮もしたい。', pay: '週額（$5.95〜$11.99）または買い切り。', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: 'ぶれた写真、重複、似た連絡先をまとめて調べたい。', pay: '月額（$7.99）または年額（$36.99）。', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: '月ごとに 1 枚ずつスワイプして見直したい。', pay: '週額（$3.99〜$9.99）または年額（$29.99）。広告あり。', ios: 'iOS 18' },
    ],
    note: 'PhotoAgent チームが作成しました。プランと価格は 2026年12月26日時点の米国 App Store のものです。変更されることがあり、国によっても違うため、購入前に App Store でご確認ください。',
  },
  ko: {
    title: 'Cleanup, CleanMyPhone, Swipewipe, PhotoAgent는 요금이 어떻게 다를까요?',
    intro:
      'PhotoAgent에는 주간 구독이 없습니다. Pro는 1주 무료 체험이 있는 연간 플랜이거나 한 번 구매입니다. 나머지 세 앱은 사진 말고 다른 기능도 있거나 쓰는 방식이 다르니, 하려는 일에 맞춰 고르세요.',
    columns: ['앱', '이런 분께', '유료 플랜', '필요 사양'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: '한 문장으로 사진을 찾고, 확인한 뒤 지우고 싶을 때.', pay: '연간($14.99) 또는 한 번 구매($29.99). 주간 플랜 없음.', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: '연락처와 메일도 정리하거나 비디오를 압축하고 싶을 때.', pay: '주간($5.95~$11.99) 또는 평생 이용.', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: '흐린 사진, 중복, 비슷한 연락처를 찾고 싶을 때.', pay: '월간($7.99) 또는 연간($36.99).', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: '월별로 한 장씩 넘기며 보고 싶을 때.', pay: '주간($3.99~$9.99) 또는 연간($29.99). 광고 있음.', ios: 'iOS 18' },
    ],
    note: 'PhotoAgent 팀이 작성했습니다. 플랜과 가격은 2026년 12월 26일 미국 App Store 기준입니다. 바뀔 수 있고 국가마다 다르니 구매 전에 App Store에서 확인하세요.',
  },
  fr: {
    title: 'Cleanup, CleanMyPhone, Swipewipe ou PhotoAgent : comment paie-t-on ?',
    intro:
      'PhotoAgent n’a pas d’abonnement à la semaine. Pro est un abonnement annuel avec 1 semaine d’essai gratuit, ou un achat unique. Les trois autres font plus que les photos ou fonctionnent autrement : choisissez selon la tâche.',
    columns: ['App', 'À choisir si', 'Formules payantes', 'Nécessite'],
    rows: [
      { id: 'photoagent', name: 'PhotoAgent', pick: 'Vous voulez décrire les photos en une phrase, les vérifier, puis supprimer.', pay: 'À l’année (14,99 $) ou achat unique (29,99 $). Pas de formule à la semaine.', ios: 'iOS 26' },
      { id: 'cleanup', name: 'Cleanup', pick: 'Vous voulez aussi trier contacts et e-mails, ou compresser des vidéos.', pay: 'À la semaine (5,95 $ à 11,99 $) ou à vie.', ios: 'iOS 15' },
      { id: 'cleanmyphone', name: 'CleanMyPhone', pick: 'Vous cherchez les photos floues, les doublons et les contacts similaires.', pay: 'Au mois (7,99 $) ou à l’année (36,99 $).', ios: 'iOS 17' },
      { id: 'swipewipe', name: 'Swipewipe', pick: 'Vous aimez parcourir vos photos mois par mois, une par une.', pay: 'À la semaine (3,99 $ à 9,99 $) ou à l’année (29,99 $). Avec publicités.', ios: 'iOS 18' },
    ],
    note: 'Rédigé par l’équipe PhotoAgent. Formules et prix relevés sur l’App Store américain le 26 décembre 2026. Ils changent et varient selon le pays : vérifiez sur l’App Store avant d’acheter.',
  },
};
