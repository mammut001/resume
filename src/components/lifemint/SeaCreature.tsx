import type { ReactNode } from 'react';

export type Creature = 'octopus' | 'blueTang' | 'manta' | 'clownfish' | 'jellyfish' | 'turtle';

/** The app's hand-drawn sea creatures, path for path from SeaCreatureDrawing.swift (a 64 × 64 box). */
const DRAWINGS: Record<Creature, ReactNode> = {
  octopus: (
    <>
      <path d="M18 36Q10 46 18 54M26 40Q23 52 30 57M38 40Q41 52 34 57M46 36Q54 46 46 54" fill="none" stroke="#1f6b4d" strokeWidth="5.5" />
      <ellipse cx="32" cy="26" rx="19" ry="17" fill="#40b58c" stroke="#1f6b4d" />
      <circle cx="25" cy="27" r="4" fill="#fff" />
      <circle cx="39" cy="27" r="4" fill="#fff" />
      <circle cx="26" cy="28" r="2" fill="#1f6b4d" />
      <circle cx="40" cy="28" r="2" fill="#1f6b4d" />
      <path d="M28 35Q32 38 36 35" fill="none" stroke="#1f6b4d" strokeWidth="2" />
    </>
  ),
  blueTang: (
    <>
      <path d="M48 32L62 20V44Z" fill="#ffd140" stroke="#17305e" />
      <ellipse cx="29" cy="32" rx="22" ry="16" fill="#2e7aff" stroke="#17305e" />
      <path d="M22 18Q28 30 22 46M32 17Q38 32 32 47" fill="none" stroke="#17305e" strokeWidth="3" />
      <path d="M12 30Q16 28 20 30" fill="none" stroke="#17305e" />
      <circle cx="14" cy="28" r="4" fill="#fff" stroke="#17305e" strokeWidth="2" />
      <circle cx="13" cy="28" r="1.8" fill="#17305e" />
    </>
  ),
  manta: (
    <>
      <path
        d="M32 14Q50 14 62 30Q47 30 41 36Q37 47 33 54L32 49L31 54Q27 47 23 36Q17 30 2 30Q14 14 32 14Z"
        fill="#4fc2a8"
        stroke="#1c6b59"
      />
      <circle cx="26" cy="26" r="2.3" fill="#fff" />
      <circle cx="38" cy="26" r="2.3" fill="#fff" />
      <circle cx="26" cy="26" r="0.9" fill="#1c6b59" />
      <circle cx="38" cy="26" r="0.9" fill="#1c6b59" />
      <path d="M28 32Q32 35 36 32" fill="none" stroke="#1c6b59" strokeWidth="2" />
    </>
  ),
  clownfish: (
    <>
      <path d="M48 32L62 20V44Z" fill="#ff8a3d" stroke="#8a3b12" />
      <ellipse cx="29" cy="32" rx="22" ry="15" fill="#ff8a3d" stroke="#8a3b12" />
      <path d="M21 19Q16 32 21 45M36 18.5Q41 32 36 45.500" fill="none" stroke="#fff" strokeWidth="5" />
      <circle cx="13" cy="29" r="3.8" fill="#fff" stroke="#8a3b12" strokeWidth="2" />
      <circle cx="12.5" cy="29" r="1.7" fill="#8a3b12" />
    </>
  ),
  jellyfish: (
    <>
      <path d="M22 38Q17 46 22 54M32 40Q27 48 32 57M42 38Q47 46 42 54" fill="none" stroke="#d9c7ff" strokeWidth="4" />
      <path d="M12 34Q17 40 22 34Q27 40 32 34Q37 40 42 34Q47 40 52 34Q52 13 32 13Q12 13 12 34Z" fill="#b08cff" stroke="#4a2e87" />
      <circle cx="26" cy="25" r="3.5" fill="#fff" />
      <circle cx="38" cy="25" r="3.5" fill="#fff" />
      <circle cx="26" cy="25" r="1.7" fill="#4a2e87" />
      <circle cx="38" cy="25" r="1.7" fill="#4a2e87" />
      <path d="M28 30Q32 33 36 30" fill="none" stroke="#4a2e87" strokeWidth="2" />
    </>
  ),
  turtle: (
    <>
      {[
        [25, 20],
        [47, 20],
        [25, 52],
        [47, 52],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="7" ry="4" fill="#7ad4ad" stroke="#1f5c47" strokeWidth="2" />
      ))}
      <circle cx="12.5" cy="30.5" r="8.5" fill="#7ad4ad" stroke="#1f5c47" />
      <circle cx="12.2" cy="28.6" r="2.6" fill="#fff" />
      <circle cx="12.2" cy="28.6" r="1.3" fill="#1f5c47" />
      <path d="M7.5 33.5Q10.5 35.500 13.5 33.5" fill="none" stroke="#1f5c47" strokeWidth="1.8" />
      <ellipse cx="34" cy="36" rx="20" ry="15" fill="#57b894" stroke="#1f5c47" />
      <ellipse cx="34" cy="36" rx="11" ry="8" fill="none" stroke="#1f5c47" strokeOpacity="0.55" strokeWidth="1.8" />
    </>
  ),
};

export default function SeaCreature({ name, className = '' }: { name: Creature; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {DRAWINGS[name]}
    </svg>
  );
}
