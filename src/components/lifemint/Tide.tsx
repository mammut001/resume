/** Two sine periods, so moving the shape by half its width loops without a jump. */
const CREST = 'M0 9 Q50 -7 100 9 T200 9 T300 9 T400 9 V18 H0 Z';

/**
 * The app's water (SeaTide.swift): two waves inside a card, filled to `level`. As in the app, the waterline never touches
 * the card's edges. Purely decorative for assistive tech; the card's text always says what the level means.
 */
export default function Tide({ level, color }: { level: number; color: string }) {
  const shown = 0.06 + 0.88 * Math.min(1, Math.max(0, level));
  return (
    <div className="lm-tide" aria-hidden="true">
      <div className="lm-tide-body" style={{ transform: `translateY(${-shown * 100}%)` }}>
        {[0, 1].map((layer) => (
          <div className="lm-wave" key={layer}>
            <svg viewBox="0 0 400 18" preserveAspectRatio="none">
              <path d={CREST} fill={color} />
            </svg>
            <div style={{ background: color }} />
          </div>
        ))}
      </div>
    </div>
  );
}
