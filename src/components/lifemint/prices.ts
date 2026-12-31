import data from './prices.json';
import { HREFLANG, type Locale } from './site';

export type ProPrice = { country: string; price: string };

const prices = data.prices as unknown as Record<string, [currency: string, lifetime: number]>;

/** The App Store price of Pro in a country, or the US one when the country is unknown or has no App Store of its own. */
export function priceFor(lang: Locale, country?: string | null): ProPrice {
  const code = country && Object.hasOwn(prices, country) ? country : 'US';
  const [currency, lifetime] = prices[code];
  return {
    country: new Intl.DisplayNames([HREFLANG[lang]], { type: 'region' }).of(code) ?? code,
    price: new Intl.NumberFormat(HREFLANG[lang], {
      style: 'currency',
      currency,
      minimumFractionDigits: Number.isInteger(lifetime) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(lifetime),
  };
}
