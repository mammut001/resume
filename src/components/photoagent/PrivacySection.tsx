import type { Dictionary } from './dictionaries/en';
import { privacyUrl, type Locale } from './site';

export default function PrivacySection({ dict, lang }: { dict: Dictionary['privacy']; lang: Locale }) {
  return (
    <section id="privacy" className="pa-section px-4 sm:px-6 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto">
        <p className="pa-kicker">{dict.eyebrow}</p>
        <h2 className="pa-h2 mt-3 text-balance">{dict.title}</h2>
        <p className="pa-lead mt-3">{dict.description}</p>

        <div className="pa-rows mt-10">
          {dict.points.map((point) => (
            <div className="pa-row" key={point.title}>
              <h3 className="pa-row-head">{point.title}</h3>
              <p className="pa-row-body text-sm">{point.body}</p>
            </div>
          ))}
          <div className="pa-row">
            <h3 className="pa-row-head">{dict.mapsTitle}</h3>
            <div>
              <p className="pa-row-body text-sm">{dict.mapsBody}</p>
              <ul className="mt-3 space-y-2 text-sm text-(--pa-body) leading-relaxed list-disc pl-5 max-w-[62ch]">
                {dict.mapsPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <a href={privacyUrl(lang)} className="pa-btn-secondary mt-6" data-link="privacy">
          {dict.policy}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
