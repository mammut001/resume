'use client';

import { useId, useState } from 'react';
import type { Dictionary } from './dictionaries/en';
import Tide from './Tide';

/** The app writes numbers with English separators in every language. */
const money = (value: number, digits = 0) =>
  `$${value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

function Slider(props: { label: string; value: number; shown: string; max: number; step: number; onChange: (value: number) => void }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {props.label}
        </label>
        <output htmlFor={id} className="text-xl font-bold tabular-nums">
          {props.shown}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="lm-range"
        min={0}
        max={props.max}
        step={props.step}
        value={props.value}
        aria-valuetext={props.shown}
        onChange={(event) => props.onChange(Number(event.target.value))}
        style={{ '--fill': `${(props.value / props.max) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}

/** The app's own sum (paycheck reconciliation): paycheck plus tips received outside it, divided by hours worked. */
export default function RateCalculator({ dict }: { dict: Dictionary['rate'] }) {
  const [hours, setHours] = useState(47);
  const [paycheck, setPaycheck] = useState(705);
  const [tips, setTips] = useState(620);

  const total = paycheck + tips;
  const share = total > 0 ? tips / total : 0;

  return (
    <section id="interactive-demo" className="lm-section scroll-mt-16 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="lm-h2">{dict.title}</h2>
        <p className="lm-lead mt-4">{dict.description}</p>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <div className="lm-card flex flex-col justify-center gap-5">
            <Slider label={dict.hours} value={hours} shown={`${hours} ${dict.hoursUnit}`} max={120} step={1} onChange={setHours} />
            <Slider label={dict.paycheck} value={paycheck} shown={money(paycheck)} max={3000} step={5} onChange={setPaycheck} />
            <Slider label={dict.tips} value={tips} shown={money(tips)} max={3000} step={5} onChange={setTips} />
          </div>

          <div className="lm-wash min-h-[330px] bg-(--lm-earn-wash) p-7 sm:p-9">
            <Tide level={share} color="var(--lm-earn-water)" />
            <div className="relative flex h-full flex-col justify-between gap-8" aria-live="polite">
              {hours > 0 ? (
                <>
                  <div>
                    <p className="font-semibold text-(--lm-text-secondary)">{dict.withTips}</p>
                    <p className="text-[clamp(52px,8vw,84px)] font-bold leading-[1.1] tracking-[-0.03em] tabular-nums">
                      {money(total / hours, 2)}
                      <span className="ml-1 text-2xl font-semibold tracking-normal">{dict.perHour}</span>
                    </p>
                    <p className="mt-1">{dict.share.replace('{p}', String(Math.round(share * 100)))}</p>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-t border-(--lm-border) pt-4">
                    <span className="font-semibold">{dict.paycheckOnly}</span>
                    <span className="text-xl font-bold tabular-nums">
                      {money(paycheck / hours, 2)}
                      <span className="ml-0.5 text-base font-semibold">{dict.perHour}</span>
                    </span>
                  </div>
                </>
              ) : (
                <p className="lm-h3">{dict.noHours}</p>
              )}
            </div>
          </div>
        </div>
        <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-(--lm-text-tertiary)">{dict.note}</p>
      </div>
    </section>
  );
}
