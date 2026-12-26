'use client';
import { useEffect, useState } from 'react';
import type { LocalPrice } from './prices';
import type { Locale } from './site';

const TEXT: Record<Locale, string> = {
  en: 'Pro in the App Store ({country}): {yearly} a year, or {lifetime} once. The App Store has the final price.',
  zh: 'Pro 的 App Store 价格（{country}）：年付 {yearly}，一次买断 {lifetime}。以 App Store 为准。',
  ja: 'Pro の App Store 価格（{country}）：年額 {yearly}、買い切り {lifetime}。正確な価格は App Store でご確認ください。',
  ko: 'Pro의 App Store 가격({country}): 연간 {yearly}, 한 번 구매 {lifetime}. 정확한 가격은 App Store에서 확인하세요.',
  es: 'Pro en el App Store ({country}): {yearly} al año, o {lifetime} en un solo pago. El precio final es el del App Store.',
  pt: 'Pro na App Store ({country}): {yearly} por ano ou {lifetime} em uma única compra. Vale o preço da App Store.',
  fr: 'Pro dans l’App Store ({country}) : {yearly} par an, ou {lifetime} en une fois. Le prix de l’App Store fait foi.',
};

type Props = { lang: Locale; initial: LocalPrice; className?: string };

/** Starts with the US price from the static page, then switches to the visitor's country. */
export default function PriceLine({ lang, initial, className }: Props) {
  const [price, setPrice] = useState(initial);
  useEffect(() => {
    const abort = new AbortController();
    fetch(`/photoagent/price?lang=${lang}`, { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((local: LocalPrice | null) => {
        if (local) setPrice(local);
      })
      .catch(() => {}); // Offline or blocked: the US price stays.
    return () => abort.abort();
  }, [lang]);
  return (
    <p className={className} data-price-line>
      {TEXT[lang]
        .replace('{country}', () => price.country)
        .replace('{yearly}', () => price.yearly)
        .replace('{lifetime}', () => price.lifetime)}
    </p>
  );
}
