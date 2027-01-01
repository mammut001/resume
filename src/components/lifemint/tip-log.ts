export type TipShift = { id: string; date: string; hours: string; cash: string; card: string; tipOut: string };
export const AMOUNTS = ['hours', 'cash', 'card', 'tipOut'] as const;

/** A typed amount: "12,5" and "12.5" are the same; anything else that is not a positive number is 0. */
export function amount(text: string) {
  const value = Number(text.trim().replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export const net = (shift: TipShift) => amount(shift.cash) + amount(shift.card) - amount(shift.tipOut);

/** Tips per hour leaves out shifts with no hours, so a missing number can't make the rate look better than it was. */
export function totals(shifts: TipShift[]) {
  const timed = shifts.filter((shift) => amount(shift.hours) > 0);
  const hours = timed.reduce((sum, shift) => sum + amount(shift.hours), 0);
  const timedTips = timed.reduce((sum, shift) => sum + net(shift), 0);
  return {
    tips: shifts.reduce((sum, shift) => sum + net(shift), 0),
    hours,
    perHour: hours > 0 ? timedTips / hours : null,
  };
}

/** The log as CSV, with a BOM so Excel reads accents and CJK headers. Cells hold only dates and plain numbers. */
export function toCsv(shifts: TipShift[], headers: string[]) {
  const date = (text: string) => (/^\d{4}-\d{2}-\d{2}$/.test(text) ? text : '');
  const rows = shifts.map((shift) => [date(shift.date), ...AMOUNTS.map((key) => amount(shift[key])), Number(net(shift).toFixed(2))]);
  return `\uFEFF${[headers.map((text) => `"${text.replaceAll('"', '""')}"`), ...rows].map((row) => row.join(',')).join('\r\n')}\r\n`;
}

/** What an earlier visit saved, or null when it is missing or not a log. */
export function parseSaved(text: string | null): TipShift[] | null {
  try {
    const saved: unknown = JSON.parse(text ?? 'null');
    if (!Array.isArray(saved) || !saved.length) return null;
    return saved.map((row, i) => {
      const field = (key: string) => (typeof row?.[key] === 'string' ? row[key] : '');
      return { id: `saved-${i}`, date: field('date'), hours: field('hours'), cash: field('cash'), card: field('card'), tipOut: field('tipOut') };
    });
  } catch {
    return null;
  }
}
