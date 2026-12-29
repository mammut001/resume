import { dateTool } from './date-tool';
import { finder } from './finder';
import { locationTool } from './location-tool';
import type { FaqItem } from './questions';
import { pageUrl, type Locale } from './site';

/** Everything a free web tool's page says. `Ui` is the text of the tool itself. */
export type ToolCopy<Ui = unknown> = {
  metaTitle: string;
  title: string;
  lead: string;
  link: string;
  linkNote: string;
  ui: Ui;
  howTitle: string;
  how: readonly (readonly [string, string])[];
  appTitle: string;
  app: string;
  faqTitle: string;
  faq: readonly FaqItem[];
};

type Tool = { slug: string; date: string; copy: Record<Locale, ToolCopy> };

/** The free web tools, in the order they are listed. `date` is when the page's content last changed. */
export const tools = {
  finder: { slug: 'similar-photo-finder', date: '2026-12-29', copy: finder },
  location: { slug: 'photo-location-remover', date: '2026-12-29', copy: locationTool },
  date: { slug: 'photo-date-changer', date: '2026-12-29', copy: dateTool },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;
export const toolList = Object.entries(tools).map(([id, tool]) => ({ id: id as ToolId, ...(tool as Tool) }));
export const toolPath = (id: ToolId, lang: Locale) => pageUrl(lang, '/' + tools[id].slug);

export const toolsTitle: Record<Locale, string> = {
  en: 'Free tools in your browser',
  zh: '在浏览器里用的免费工具',
  ja: 'ブラウザで使える無料ツール',
  ko: '브라우저에서 쓰는 무료 도구',
  es: 'Herramientas gratis en tu navegador',
  pt: 'Ferramentas grátis no navegador',
  fr: 'Outils gratuits dans le navigateur',
};
