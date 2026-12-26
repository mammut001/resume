// Reads PhotoAgent Pro prices from the public App Store page of every storefront and writes
// src/components/photoagent/prices.json. Run it after changing a price in App Store Connect:
//   node scripts/update-photoagent-prices.mjs
import { writeFile } from 'node:fs/promises';

const APP = '6838622854';
const OUT = new URL('../src/components/photoagent/prices.json', import.meta.url);
const STOREFRONTS = `ae af ag ai al am ao ar at au az ba bb be bf bg bh bj bm bn bo br bs bt bw by bz ca cd cg ch ci cl cm cn
co cr cv cy cz de dk dm do dz ec ee eg es fi fj fm fr ga gb gd ge gh gm gr gt gw gy hk hn hr hu id ie il in iq is it jm jo jp
ke kg kh kn kr kw ky kz la lb lc lk lr lt lu lv ly ma md me mg mk ml mm mn mo mr ms mt mu mv mw mx my mz na ne ng ni nl no np
nr nz om pa pe pg ph pk pl pt pw py qa ro rs ru rw sa sb sc se sg si sk sl sn sr st sv sz tc td th tj tm tn to tr tt tw tz ua
ug us uy uz vc ve vg vn vu xk ye za zm zw`.split(/\s+/);

async function get(url, tries = 4) {
  for (let i = 1; ; i++) {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh) Safari/605' } }).catch(() => null);
    if (r?.ok) return r.text();
    if (r?.status === 404 || i === tries) throw new Error(`${url}: ${r?.status ?? 'network error'}`);
    await new Promise((done) => setTimeout(done, 3000 * i));
  }
}

/** "R$ 199,90" → 199.9, "¥4,500" → 4500: a final separator followed by one or two digits is the decimal mark.
 * Indonesia writes thousands as a word: "Rp 299ribu" → 299000. */
function amount(text) {
  const digits = text.replace(/[^\d.,]/g, '').replace(/^[.,]+|[.,]+$/g, '');
  const [, whole, cents = '0'] = digits.match(/^(.*?)(?:[.,](\d{1,2}))?$/);
  return Number(`${whole.replace(/[.,]/g, '')}.${cents}`) * (/ribu/i.test(text) ? 1000 : 1);
}

async function read(cc) {
  const [page, lookup] = await Promise.all([
    get(`https://apps.apple.com/${cc}/app/id${APP}?l=en`),
    get(`https://itunes.apple.com/lookup?id=${APP}&country=${cc}`),
  ]);
  const currency = JSON.parse(lookup).results[0]?.currency;
  const pairs = [...page.matchAll(/"leadingText":"(PhotoAgent Pro[^"]*)","trailingText":"([^"]+)"/g)];
  const found = [...new Map(pairs.map((m) => [m[1], m[2]])).values()];
  if (!currency || found.length !== 2) throw new Error(`${cc}: ${currency}, ${found.length} prices`);
  // Product names are translated, so tell the two apart by price: lifetime always costs more than a year.
  const [yearly, lifetime] = found.map(amount).sort((a, b) => a - b);
  if (!(yearly > 0 && lifetime > yearly)) throw new Error(`${cc}: ${found}`);
  return { row: [currency, yearly, lifetime], found };
}

const prices = {};
const failed = [];
const queue = [...STOREFRONTS];
await Promise.all(
  Array.from({ length: 5 }, async () => {
    for (let cc; (cc = queue.shift()); ) {
      try {
        const { row, found } = await read(cc);
        prices[cc.toUpperCase()] = row;
        if (process.argv.includes('--verbose')) console.log(cc, ...row, found.join(' / '));
      } catch (error) {
        failed.push(error.message);
      }
    }
  }),
);
if (!prices.US) throw new Error('No US price, nothing written');
const rows = Object.keys(prices).sort().map((cc) => `    "${cc}": ${JSON.stringify(prices[cc])}`);
const checked = new Date().toISOString().slice(0, 10);
await writeFile(OUT, `{\n  "checked": "${checked}",\n  "prices": {\n${rows.join(',\n')}\n  }\n}\n`);
console.log(rows.length, 'storefronts written.', failed.length, 'without prices:', failed.join('\n'));
