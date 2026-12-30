const STEPS = 96;

/** Two sine periods across a 200-wide box, so the shape can drift by half its width without a seam. */
function wavePath(level: number, shift: number, amplitude: number): string {
  // A little water stays visible when empty, and a little air when full.
  const top = 100 - 100 * (0.06 + 0.88 * Math.min(1, Math.max(0, level)));
  const points = Array.from({ length: STEPS + 1 }, (_, step) => {
    const x = step / STEPS;
    const y = top + amplitude * Math.sin((x * 2 + shift) * 2 * Math.PI);
    return `${(x * 200).toFixed(2)},${y.toFixed(2)}`;
  });
  return `M0,100 L${points.join(" L")} L200,100 Z`;
}

/**
 * Two layers of water behind a tile's content. `level` is 0 to 1; `amplitude` is the wave height in percent of the
 * tile, so tall tiles want a smaller one. The tile sets the colour through --kj-tone.
 */
export default function Water({ level, amplitude = 2.5 }: { level: number; amplitude?: number }) {
  return (
    <span className="kj-water" aria-hidden="true">
      {[0, 0.42].map((shift) => (
        <svg key={shift} viewBox="0 0 200 100" preserveAspectRatio="none" focusable="false">
          <path d={wavePath(level, shift, amplitude)} />
        </svg>
      ))}
    </span>
  );
}
