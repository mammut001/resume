import type { Locale } from './site';

type Changelog = {
  title: string;
  back: string;
  description: string;
  /** Shown instead of a date for a version that is not on the App Store yet. */
  upcoming: string;
  initial: string;
};

/** One App Store version, newest first. `date` is null until the version is on the App Store. */
type Release = {
  version: string;
  date: string | null;
  notes: Record<Locale, readonly string[]>;
};

export const initialReleaseDate = '2026-11-28';

export const releases: readonly Release[] = [
  {
    version: '1.0.3',
    date: null,
    notes: {
      en: [
        'New: Memories. A few photos each day on a Home Screen widget, from this date in earlier years or from other times you may have forgotten.',
        'Tell it what you like: More like this, Show less, or put a day away. It learns on your iPhone; nothing is uploaded.',
        'Selfies taken with other camera apps, such as WeChat’s, now show up when you search for selfies.',
      ],
      zh: [
        '新增「回忆」：主屏幕小组件每天推荐几张照片，有往年今天拍的，也有你可能已经忘了的。',
        '告诉它你喜欢什么：多看这种、少看这种，或者把某一天先收起来。只在 iPhone 上学习，不会上传。',
        '用微信等其他 App 的相机拍的自拍，现在搜“自拍”也能找到。',
      ],
      ja: [
        '新機能「思い出」：ホーム画面のウィジェットに毎日数枚の写真を表示します。過去の同じ日の写真や、忘れていたかもしれない写真から選びます。',
        '好みを伝えられます：「似た写真をもっと」「少なめに」、またはその日をしばらく非表示に。学習は iPhone 上だけで行われ、アップロードされません。',
        'WeChat など他のカメラアプリで撮った自撮りも、「自撮り」で検索できるようになりました。',
      ],
      ko: [
        '새 기능 "추억": 홈 화면 위젯에 매일 사진 몇 장을 보여 줍니다. 지난 해 같은 날의 사진이나 잊고 있던 사진에서 골라 줍니다.',
        '취향을 알려 주세요: 이런 사진 더 보기, 덜 보기, 또는 그날을 잠시 숨기기. iPhone에서만 학습하며 업로드하지 않습니다.',
        'WeChat 등 다른 카메라 앱으로 찍은 셀카도 이제 "셀카"로 검색할 수 있습니다.',
      ],
      es: [
        'Nuevo: Recuerdos. Unas cuantas fotos cada día en un widget de la pantalla de inicio, de esta fecha en años anteriores o de momentos que quizá habías olvidado.',
        'Dile lo que te gusta: Más como esta, Mostrar menos o guardar un día por un tiempo. Aprende en tu iPhone; no se sube nada.',
        'Los selfies hechos con otras apps de cámara, como la de WeChat, ahora aparecen al buscar selfies.',
      ],
      fr: [
        'Nouveau : Souvenirs. Quelques photos chaque jour dans un widget de l’écran d’accueil, prises à cette date les années précédentes ou à des moments que vous aviez peut-être oubliés.',
        'Dites-lui ce que vous aimez : Plus comme celle-ci, Moins souvent, ou mettre une journée de côté. Il apprend sur votre iPhone ; rien n’est envoyé.',
        'Les selfies pris avec d’autres apps photo, comme celle de WeChat, apparaissent désormais quand vous cherchez des selfies.',
      ],
    },
  },
  {
    version: '1.0.2',
    date: '2026-12-06',
    notes: {
      en: [
        'PhotoAgent Pro: a yearly subscription with a one-week free trial, or a one-time lifetime purchase. The free version lets you act on 5 photos a day.',
        'Bug fixes and general improvements.',
      ],
      zh: [
        'PhotoAgent Pro：年订阅（含 7 天免费试用），或一次性买断永久使用。免费版每天可以处理 5 张照片。',
        '修复问题，并改进使用体验。',
      ],
      ja: [
        'PhotoAgent Pro：1 週間の無料トライアル付きの年間サブスクリプション、または買い切りの永久ライセンス。無料版では 1 日 5 枚まで操作できます。',
        '不具合の修正と全般的な改善を行いました。',
      ],
      ko: [
        'PhotoAgent Pro: 1주 무료 체험이 포함된 연간 구독 또는 한 번 구매로 평생 이용. 무료 버전은 하루 5장까지 처리할 수 있습니다.',
        '오류를 수정하고 전반적인 사용성을 개선했습니다.',
      ],
      es: [
        'PhotoAgent Pro: suscripción anual con una semana de prueba gratis, o compra única de por vida. La versión gratuita permite actuar sobre 5 fotos al día.',
        'Correcciones de errores y mejoras generales.',
      ],
      fr: [
        'PhotoAgent Pro : un abonnement annuel avec une semaine d’essai gratuit, ou un achat unique à vie. La version gratuite permet d’agir sur 5 photos par jour.',
        'Corrections de bogues et améliorations générales.',
      ],
    },
  },
  {
    version: '1.0.1',
    date: '2026-12-01',
    notes: {
      en: [
        'Search for text inside photos, such as a store name printed on a receipt.',
        'Find photos by describing them in a full sentence. Download the optional Precise descriptions model in Settings to use this feature.',
        'Search and thumbnails are more responsive when Low Power Mode is on.',
        'Bug fixes and general improvements.',
      ],
      zh: [
        '可以搜索照片里的文字，比如小票上印的店名。',
        '可以用一句完整的话描述你想找的照片。使用前，请在设置里下载可选的「精准描述」模型。',
        '开启低电量模式时，搜索和缩略图加载更流畅。',
        '修复问题，并改进使用体验。',
      ],
      ja: [
        'レシートに印字された店名など、写真に写っている文字で検索できます。',
        '探したい写真を一文で説明して検索できます。この機能を使うには、設定でオプションの高精度説明モデルをダウンロードしてください。',
        '低電力モードでも、検索やサムネイルの表示がスムーズになりました。',
        '不具合の修正と全般的な改善を行いました。',
      ],
      ko: [
        '영수증에 인쇄된 상점 이름처럼 사진 속의 텍스트를 검색할 수 있습니다.',
        '찾고 싶은 사진을 문장으로 설명해 검색할 수 있습니다. 이 기능을 사용하려면 설정에서 선택 사항인 정밀 설명 모델을 다운로드하세요.',
        '저전력 모드에서 검색과 썸네일 표시가 더 빨라졌습니다.',
        '오류를 수정하고 전반적인 사용성을 개선했습니다.',
      ],
      es: [
        'Busca texto dentro de las fotos, como el nombre de una tienda impreso en un recibo.',
        'Encuentra fotos describiéndolas con una frase completa. Para usar esta función, descarga el modelo opcional de descripciones precisas en Ajustes.',
        'La búsqueda y las miniaturas responden mejor en el modo de bajo consumo.',
        'Correcciones de errores y mejoras generales.',
      ],
      fr: [
        'Recherchez du texte dans vos photos, par exemple le nom d’un magasin imprimé sur un reçu.',
        'Retrouvez une photo en la décrivant avec une phrase complète. Pour utiliser cette fonction, téléchargez le modèle facultatif de descriptions précises dans les réglages.',
        'La recherche et les vignettes réagissent plus rapidement en mode économie d’énergie.',
        'Corrections de bogues et améliorations générales.',
      ],
    },
  },
];

export const changelog: Record<Locale, Changelog> = {
  en: {
    title: 'Changelog',
    back: 'Back to PhotoAgent',
    description: 'See what changed in each version of PhotoAgent.',
    upcoming: 'Coming soon',
    initial: 'First App Store release.',
  },
  zh: {
    title: '更新日志',
    back: '返回 PhotoAgent',
    description: '查看 PhotoAgent 各版本的更新内容。',
    upcoming: '即将推出',
    initial: '首次在 App Store 上架。',
  },
  ja: {
    title: '更新履歴',
    back: 'PhotoAgent に戻る',
    description: 'PhotoAgent のバージョンごとの変更点をご紹介します。',
    upcoming: '近日公開',
    initial: 'App Store で初公開。',
  },
  ko: {
    title: '업데이트 내역',
    back: 'PhotoAgent로 돌아가기',
    description: 'PhotoAgent의 버전별 변경 사항을 확인하세요.',
    upcoming: '곧 출시',
    initial: 'App Store에 처음 출시했습니다.',
  },
  es: {
    title: 'Historial de cambios',
    back: 'Volver a PhotoAgent',
    description: 'Consulta las novedades de cada versión de PhotoAgent.',
    upcoming: 'Próximamente',
    initial: 'Primera versión en el App Store.',
  },
  fr: {
    title: 'Notes de version',
    back: 'Retour à PhotoAgent',
    description: 'Découvrez les nouveautés de chaque version de PhotoAgent.',
    upcoming: 'Bientôt disponible',
    initial: 'Première version sur l’App Store.',
  },
};
