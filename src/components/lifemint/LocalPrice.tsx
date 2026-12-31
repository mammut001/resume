'use client';
import { useEffect, useState } from 'react';
import type { ProPrice } from './prices';
import type { Locale } from './site';

/** One request per language, shared by every price on the page. */
const requests = new Map<Locale, Promise<ProPrice | null>>();

function localPrice(lang: Locale) {
  let request = requests.get(lang);
  if (!request) {
    request = fetch(`/lifemint/price?lang=${lang}`)
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null); // Offline or blocked: the US price stays.
    requests.set(lang, request);
  }
  return request;
}

type Props = { lang: Locale; text: string; initial: ProPrice };

/** Fills {price} and {country}: the US ones from the static page first, then those of the visitor's country. */
export default function LocalPrice({ lang, text, initial }: Props) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    let live = true;
    localPrice(lang).then((local) => {
      if (live && local) setValue(local);
    });
    return () => {
      live = false;
    };
  }, [lang]);
  return <>{text.replace('{price}', () => value.price).replace('{country}', () => value.country)}</>;
}
