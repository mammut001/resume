import type { Locale } from './site';

type Changelog = {
  title: string;
  back: string;
  description: string;
  initial: string;
  updates: readonly string[];
};

export const latestVersion = '1.0.1';
export const latestReleaseDate = '2026-12-01';
export const initialReleaseDate = '2026-11-28';

export const changelog: Record<Locale, Changelog> = {
  en: {
    title: 'Changelog',
    back: 'Back to PhotoAgent',
    description: 'See what changed in each version of PhotoAgent.',
    initial: 'First App Store release.',
    updates: [
      'Search for text inside photos, such as a store name printed on a receipt.',
      'Find photos by describing them in a full sentence. Download the optional Precise descriptions model in Settings to use this feature.',
      'Search and thumbnails are more responsive when Low Power Mode is on.',
      'Bug fixes and general improvements.',
    ],
  },
  zh: {
    title: '更新日志',
    back: '返回 PhotoAgent',
    description: '查看 PhotoAgent 各版本的更新内容。',
    initial: '首次在 App Store 上架。',
    updates: [
      '可以搜索照片里的文字，比如小票上印的店名。',
      '可以用一句完整的话描述你想找的照片。使用前，请在设置里下载可选的「精准描述」模型。',
      '开启低电量模式时，搜索和缩略图加载更流畅。',
      '修复问题，并改进使用体验。',
    ],
  },
  ja: {
    title: '更新履歴',
    back: 'PhotoAgent に戻る',
    description: 'PhotoAgent のバージョンごとの変更点をご紹介します。',
    initial: 'App Store で初公開。',
    updates: [
      'レシートに印字された店名など、写真に写っている文字で検索できます。',
      '探したい写真を一文で説明して検索できます。この機能を使うには、設定でオプションの高精度説明モデルをダウンロードしてください。',
      '低電力モードでも、検索やサムネイルの表示がスムーズになりました。',
      '不具合の修正と全般的な改善を行いました。',
    ],
  },
  ko: {
    title: '업데이트 내역',
    back: 'PhotoAgent로 돌아가기',
    description: 'PhotoAgent의 버전별 변경 사항을 확인하세요.',
    initial: 'App Store에 처음 출시했습니다.',
    updates: [
      '영수증에 인쇄된 상점 이름처럼 사진 속의 텍스트를 검색할 수 있습니다.',
      '찾고 싶은 사진을 문장으로 설명해 검색할 수 있습니다. 이 기능을 사용하려면 설정에서 선택 사항인 정밀 설명 모델을 다운로드하세요.',
      '저전력 모드에서 검색과 썸네일 표시가 더 빨라졌습니다.',
      '오류를 수정하고 전반적인 사용성을 개선했습니다.',
    ],
  },
  es: {
    title: 'Historial de cambios',
    back: 'Volver a PhotoAgent',
    description: 'Consulta las novedades de cada versión de PhotoAgent.',
    initial: 'Primera versión en el App Store.',
    updates: [
      'Busca texto dentro de las fotos, como el nombre de una tienda impreso en un recibo.',
      'Encuentra fotos describiéndolas con una frase completa. Para usar esta función, descarga el modelo opcional de descripciones precisas en Ajustes.',
      'La búsqueda y las miniaturas responden mejor en el modo de bajo consumo.',
      'Correcciones de errores y mejoras generales.',
    ],
  },
  fr: {
    title: 'Notes de version',
    back: 'Retour à PhotoAgent',
    description: 'Découvrez les nouveautés de chaque version de PhotoAgent.',
    initial: 'Première version sur l’App Store.',
    updates: [
      'Recherchez du texte dans vos photos, par exemple le nom d’un magasin imprimé sur un reçu.',
      'Retrouvez une photo en la décrivant avec une phrase complète. Pour utiliser cette fonction, téléchargez le modèle facultatif de descriptions précises dans les réglages.',
      'La recherche et les vignettes réagissent plus rapidement en mode économie d’énergie.',
      'Corrections de bogues et améliorations générales.',
    ],
  },
};
