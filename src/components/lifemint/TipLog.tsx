'use client';

import { useEffect, useRef, useState } from 'react';
import { AMOUNTS, net, parseSaved, toCsv, totals, type TipShift } from './tip-log';
import type { TipLogCopy } from './tip-tracker';

const STORAGE_KEY = 'lifemint-tip-log';
const money = (value: number) =>
  `${value < 0 ? '-' : ''}$${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
const blank = (id: string, date = ''): TipShift => ({ id, date, hours: '', cash: '', card: '', tipOut: '' });

/** A working tip log. It lives in this browser's storage; nothing is uploaded. */
export default function TipLog({ dict }: { dict: TipLogCopy }) {
  const [shifts, setShifts] = useState<TipShift[]>([blank('first')]);
  const [confirming, setConfirming] = useState(false);
  const loaded = useRef(false);
  const nextId = useRef(0);

  // The saved log and today's date exist only in the browser, so they come in after the static page.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let saved: TipShift[] | null = null;
      try {
        saved = parseSaved(localStorage.getItem(STORAGE_KEY));
      } catch {
        // Storage is blocked: the log still works for this visit.
      }
      loaded.current = true;
      // Keep anything typed before this ran.
      setShifts((now) => (now.some((s) => s.date || AMOUNTS.some((key) => s[key])) ? now : saved ?? [blank('first', today())]));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shifts));
    } catch {
      // Same: nothing to do when storage is blocked or full.
    }
  }, [shifts]);

  const change = (id: string, key: keyof TipShift, value: string) => {
    setConfirming(false);
    setShifts((now) => now.map((shift) => (shift.id === id ? { ...shift, [key]: value } : shift)));
  };
  const add = () => {
    setConfirming(false);
    nextId.current += 1;
    const row = blank(`new-${nextId.current}`, today());
    setShifts((now) => [...now, row]);
  };
  const remove = (id: string) => {
    setConfirming(false);
    setShifts((now) => (now.length > 1 ? now.filter((shift) => shift.id !== id) : [blank(id, today())]));
  };
  const clear = () => {
    if (confirming) setShifts([blank('first', today())]);
    setConfirming(!confirming);
  };
  const download = () => {
    const headers = [dict.date, dict.hours, dict.cash, dict.card, dict.tipOut, dict.net];
    const url = URL.createObjectURL(new Blob([toCsv(shifts, headers)], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `tips-${today()}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const sum = totals(shifts);
  const field = 'mt-1 h-11 w-full min-w-0 rounded-[14px] bg-(--lm-inset) px-3 text-base tabular-nums text-(--lm-text-primary)';

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="lm-card">
        <ul className="space-y-5">
          {shifts.map((shift) => (
            <li key={shift.id} className="grid grid-cols-2 items-end gap-3 border-b border-(--lm-border) pb-5 sm:grid-cols-[1.5fr_repeat(4,1fr)_auto]">
              <label className="col-span-2 text-sm font-semibold text-(--lm-text-secondary) sm:col-span-1">
                {dict.date}
                <input type="date" className={field} value={shift.date} onChange={(e) => change(shift.id, 'date', e.target.value)} />
              </label>
              {AMOUNTS.map((key) => (
                <label key={key} className="text-sm font-semibold text-(--lm-text-secondary)">
                  {dict[key]}
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0"
                    className={field}
                    value={shift[key]}
                    onChange={(e) => change(shift.id, key, e.target.value)}
                  />
                </label>
              ))}
              <div className="col-span-2 flex items-center justify-between sm:col-span-1">
                <span className="text-sm font-semibold sm:hidden">
                  {dict.net} <span className="tabular-nums">{money(net(shift))}</span>
                </span>
                <button type="button" onClick={() => remove(shift.id)} aria-label={dict.remove} title={dict.remove} className="grid h-11 w-11 place-items-center rounded-full text-2xl text-(--lm-text-tertiary) hover:bg-(--lm-tint)">
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={add} className="lm-btn-primary lm-btn-small">{dict.add}</button>
          <button type="button" onClick={download} className="lm-btn-secondary lm-btn-small !bg-(--lm-inset)">{dict.download}</button>
          <button type="button" onClick={clear} className="min-h-11 px-3 text-[15px] font-semibold text-(--lm-text-tertiary)">
            {confirming ? dict.clearConfirm : dict.clear}
          </button>
        </div>
      </div>
      <dl className="lm-wash flex flex-col justify-center gap-6 bg-(--lm-earn-wash) p-7" aria-live="polite">
        <div>
          <dt className="font-semibold text-(--lm-text-secondary)">{dict.perHour}</dt>
          <dd className="text-[46px] font-bold leading-tight tabular-nums">{sum.perHour === null ? '–' : money(sum.perHour)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-(--lm-text-secondary)">{dict.totalTips}</dt>
          <dd className="text-2xl font-bold tabular-nums">{money(sum.tips)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-(--lm-text-secondary)">{dict.totalHours}</dt>
          <dd className="text-2xl font-bold tabular-nums">{Number(sum.hours.toFixed(2))}</dd>
        </div>
      </dl>
      <p className="text-[15px] leading-relaxed text-(--lm-text-tertiary) lg:col-span-2">{dict.saved}</p>
    </div>
  );
}
