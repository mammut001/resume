import { finder, finderPath } from './finder';
import { guides, guidePath, chineseGuides, type GuideLanguage } from './guides';

export default function GuideLinks({ current, lang }: { current?: string; lang: GuideLanguage }) {
  const zh = lang === 'zh';
  return (
    <section id="guides" className="pa-section mx-auto max-w-5xl px-6">
      <p className="pa-kicker">{zh ? 'PhotoAgent 使用指南' : 'PhotoAgent guides'}</p>
      <h2 className="pa-h2 mt-3">
        {zh
          ? current
            ? '更多相册问题'
            : '你想怎样整理照片？'
          : current
            ? 'More iPhone photo questions'
            : 'What would you like to do?'}
      </h2>
      <a
        href={`/photoagent/${lang}/demo`}
        className="pa-clay mt-6 flex items-center justify-between gap-4 p-5 text-(--pa-title) hover:underline"
      >
        <span>
          <strong>
            {zh ? '看实测：按地点和月份找照片' : 'See how location and month change the results'}
          </strong>
          <span className="mt-1 block text-sm text-(--pa-secondary)">
            {zh
              ? '中英文搜索记录、结果截图和两套测试图片'
              : 'Compare English and Chinese searches and download both sample sets.'}
          </span>
        </span>
        <span aria-hidden="true">→</span>
      </a>
      {current !== 'similar-photo-finder' && (
        <a
          href={finderPath(lang)}
          className="pa-clay mt-4 flex items-center justify-between gap-4 p-5 text-(--pa-title) hover:underline"
        >
          <span>
            <strong>{finder[lang].link}</strong>
            <span className="mt-1 block text-sm text-(--pa-secondary)">{finder[lang].linkNote}</span>
          </span>
          <span aria-hidden="true">→</span>
        </a>
      )}
      <ul className="mt-6 divide-y divide-(--pa-card-border)">
        {guides
          .filter((g) => g.slug !== current)
          .map((g) => (
            <li key={g.slug}>
              <a
                className="flex items-center justify-between gap-4 py-5 font-semibold text-(--pa-title) hover:underline"
                href={guidePath(g.slug, lang)}
              >
                {zh ? chineseGuides[g.slug].title : g.title}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
}
