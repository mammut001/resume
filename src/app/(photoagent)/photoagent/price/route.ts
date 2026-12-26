import { priceFor } from '@/components/photoagent/prices';
import { isLocale } from '@/components/photoagent/site';

/**
 * The Pro price for the visitor's country, as Vercel reports it in x-vercel-ip-country. Only the country code is read,
 * and nothing is stored. The pages themselves stay static and carry the US price, so crawlers always see that one.
 */
export function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get('lang') ?? 'en';
  const price = priceFor(isLocale(lang) ? lang : 'en', request.headers.get('x-vercel-ip-country'));
  return Response.json(price, { headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } });
}
