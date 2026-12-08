import PhoneScreenshot from './DeviceFrame';
import type { Dictionary } from './dictionaries/en';

/**
 * A static recreation of the real PaycheckForecastCard anatomy, so the section
 * shows exactly what the user sees: payday, estimate, likely range, basis, and
 * the recorded / base pay / tips tiles.
 */
export default function PaycheckSection({ dict }: { dict: Dictionary['paycheck'] }) {
  const { card } = dict;

  return (
    <section id="paycheck" className="lm-section scroll-mt-20 px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <p className="lm-kicker">{dict.eyebrow}</p>
        <h2 className="lm-h2 mt-3">{dict.title}</h2>
        <p className="lm-lead mt-3">{dict.description}</p>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="mx-auto w-full max-w-[400px] lg:mx-0">
            <PhoneScreenshot src="earnings" alt={dict.title} />
          </div>

          {/* Card facsimile */}
          <div className="min-w-0 rounded-[24px] border border-(--lm-border) bg-(--lm-white) p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-(--lm-brand-dark-text)" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                <div>
                  <p className="text-xs text-(--lm-text-tertiary)">{card.caption}</p>
                  <p className="text-sm font-semibold text-(--lm-text-primary)">{card.payday}</p>
                </div>
              </div>
              <span className="whitespace-nowrap rounded-full bg-(--lm-brand-soft) px-2.5 py-1 text-xs font-semibold text-(--lm-brand-dark-text)">
                {card.daysRemaining}
              </span>
            </div>

            <div className="mb-1">
              <p className="mb-1 text-xs text-(--lm-text-tertiary)">{card.estimate}</p>
              <p className="text-[40px] font-semibold leading-none tabular-nums text-(--lm-text-primary)">
                $650
              </p>
            </div>
            <p className="mb-1 text-sm font-semibold text-(--lm-brand-dark-text)">{card.range}</p>
            <p className="mb-1 text-xs text-(--lm-text-secondary)">{card.basis}</p>
            <p className="mb-6 text-xs text-(--lm-text-tertiary)">{card.confidence}</p>

            <div className="mb-5 grid grid-cols-3 gap-2">
              {[
                { value: '12.4 h', label: card.recorded },
                { value: '$310.00', label: card.basePay },
                { value: '$48.20', label: card.tips },
              ].map((tile) => (
                <div key={tile.label} className="rounded-xl bg-(--lm-bg) px-3 py-3 text-center">
                  <p className="text-sm font-semibold tabular-nums text-(--lm-text-primary)">{tile.value}</p>
                  <p className="mt-0.5 text-[11px] text-(--lm-text-tertiary)">{tile.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 border-t border-(--lm-border) pt-4">
              <p className="flex items-start gap-2 text-xs text-(--lm-text-secondary)">
                <svg aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--lm-brand-dark-text)" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {card.shiftHours}
              </p>
              <p className="flex items-start gap-2 text-xs text-(--lm-text-secondary)">
                <svg aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--lm-brand-dark-text)" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {card.expectedTips}
              </p>
            </div>

            <p className="mt-5 border-t border-(--lm-border) pt-4 text-[11px] text-(--lm-text-tertiary)">
              {card.disclaimer}
            </p>
          </div>
        </div>

        <div className="lm-rows mt-14">
          {dict.points.map((point, i) => (
            <div className="lm-row" key={point.title}>
              <h3 className="lm-row-head">
                <span className="lm-row-index mr-2">{String(i + 1).padStart(2, '0')}</span>
                {point.title}
              </h3>
              <p className="lm-row-body text-sm">{point.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-xl text-xs leading-relaxed text-(--lm-text-tertiary)">{dict.footnote}</p>
      </div>
    </section>
  );
}
