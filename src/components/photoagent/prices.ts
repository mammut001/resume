import data from './prices.json';
import { HREFLANG, type Locale } from './site';

export type LocalPrice = { country: string; yearly: string; lifetime: string };

const prices = data.prices as unknown as Record<string, [currency: string, yearly: number, lifetime: number]>;

/** App Store prices for a country, or the US ones when the country is unknown or has no App Store of its own. */
export function priceFor(lang: Locale, country?: string | null): LocalPrice {
  const code = country && Object.hasOwn(prices, country) ? country : 'US';
  const [currency, yearly, lifetime] = prices[code];
  const format = (value: number) =>
    new Intl.NumberFormat(HREFLANG[lang], {
      style: 'currency',
      currency,
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);
  return {
    country: new Intl.DisplayNames([HREFLANG[lang]], { type: 'region' }).of(code) ?? code,
    yearly: format(yearly),
    lifetime: format(lifetime),
  };
}
