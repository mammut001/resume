// Reads PhotoAgent Pro prices for every storefront from the App Store Connect API and writes
// src/components/photoagent/prices.json. It only sends GET requests.
//   ASC_KEY_ID=... ASC_ISSUER_ID=... node scripts/update-photoagent-prices-from-connect.mjs [--dry-run]
// The private key stays outside the repository, by default in
// ~/.appstoreconnect/private_keys/AuthKey_<key id>.p8 (set ASC_KEY_PATH for another place).
// Without a key, scripts/update-photoagent-prices.mjs reads the same prices from the public App Store pages.
import { sign } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const APP = '6838622854';
const YEARLY = 'doge.PhotoAgent.pro.yearly';
const LIFETIME = 'doge.PhotoAgent.pro.lifetime';
const API = 'https://api.appstoreconnect.apple.com';
const OUT = new URL('../src/components/photoagent/prices.json', import.meta.url);

// App Store Connect names territories with three letters, the site with two.
const TERRITORIES = Object.fromEntries(
  `ARE:AE AFG:AF ATG:AG AIA:AI ALB:AL ARM:AM AGO:AO ARG:AR AUT:AT AUS:AU AZE:AZ BIH:BA BRB:BB BEL:BE BFA:BF
BGR:BG BHR:BH BEN:BJ BMU:BM BRN:BN BOL:BO BRA:BR BHS:BS BTN:BT BWA:BW BLR:BY BLZ:BZ CAN:CA COD:CD COG:CG
CHE:CH CIV:CI CHL:CL CMR:CM CHN:CN COL:CO CRI:CR CPV:CV CYP:CY CZE:CZ DEU:DE DNK:DK DMA:DM DOM:DO DZA:DZ
ECU:EC EST:EE EGY:EG ESP:ES FIN:FI FJI:FJ FSM:FM FRA:FR GAB:GA GBR:GB GRD:GD GEO:GE GHA:GH GMB:GM GRC:GR
GTM:GT GNB:GW GUY:GY HKG:HK HND:HN HRV:HR HUN:HU IDN:ID IRL:IE ISR:IL IND:IN IRQ:IQ ISL:IS ITA:IT JAM:JM
JOR:JO JPN:JP KEN:KE KGZ:KG KHM:KH KNA:KN KOR:KR KWT:KW CYM:KY KAZ:KZ LAO:LA LBN:LB LCA:LC LKA:LK LBR:LR
LTU:LT LUX:LU LVA:LV LBY:LY MAR:MA MDA:MD MNE:ME MDG:MG MKD:MK MLI:ML MMR:MM MNG:MN MAC:MO MRT:MR MSR:MS
MLT:MT MUS:MU MDV:MV MWI:MW MEX:MX MYS:MY MOZ:MZ NAM:NA NER:NE NGA:NG NIC:NI NLD:NL NOR:NO NPL:NP NRU:NR
NZL:NZ OMN:OM PAN:PA PER:PE PNG:PG PHL:PH PAK:PK POL:PL PRT:PT PLW:PW PRY:PY QAT:QA ROU:RO SRB:RS RUS:RU
RWA:RW SAU:SA SLB:SB SYC:SC SWE:SE SGP:SG SVN:SI SVK:SK SLE:SL SEN:SN SUR:SR STP:ST SLV:SV SWZ:SZ TCA:TC
TCD:TD THA:TH TJK:TJ TKM:TM TUN:TN TON:TO TUR:TR TTO:TT TWN:TW TZA:TZ UKR:UA UGA:UG USA:US URY:UY UZB:UZ
VCT:VC VEN:VE VGB:VG VNM:VN VUT:VU XKS:XK YEM:YE ZAF:ZA ZMB:ZM ZWE:ZW`
    .split(/\s+/)
    .map((pair) => pair.split(':')),
);

const { ASC_KEY_ID: keyId, ASC_ISSUER_ID: issuer } = process.env;
if (!keyId || !issuer) throw new Error('Set ASC_KEY_ID and ASC_ISSUER_ID');
const key = await readFile(
  process.env.ASC_KEY_PATH ?? join(homedir(), '.appstoreconnect', 'private_keys', `AuthKey_${keyId}.p8`),
  'utf8',
);

function token() {
  const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const body = `${part({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${part({
    iss: issuer,
    iat: now,
    exp: now + 600,
    aud: 'appstoreconnect-v1',
  })}`;
  return `${body}.${sign('sha256', Buffer.from(body), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
}
const authorization = `Bearer ${token()}`;

async function get(path) {
  const r = await fetch(`${API}${path}`, { headers: { authorization } });
  const body = await r.json().catch(() => ({}));
  if (r.ok) return body;
  const why = body.errors?.map((e) => `${e.code}: ${e.detail}`).join('; ');
  throw new Error(`${r.status} for ${path} ${why ?? ''}`);
}

/** Every page of a list, with the included records of all pages. */
async function list(path) {
  const data = [];
  const included = new Map();
  for (let next = path; next; ) {
    const page = await get(next);
    data.push(...page.data);
    for (const item of page.included ?? []) included.set(`${item.type}/${item.id}`, item);
    const link = page.links?.next;
    if (link && !link.startsWith(`${API}/`)) throw new Error(`Unexpected address in a page link: ${link}`);
    next = link?.slice(API.length);
  }
  return { data, included };
}

function only(items, productId) {
  const found = items.filter((item) => item.attributes.productId === productId);
  if (found.length !== 1) throw new Error(`${found.length} products named ${productId}`);
  return found[0].id;
}

const today = new Date().toISOString().slice(0, 10);

/** Territory → [currency, price] that a new customer pays today. Future prices are ignored. */
function current({ data, included }, pointName) {
  const best = new Map();
  for (const { attributes, relationships } of data) {
    const { startDate, endDate, planType } = attributes;
    if (planType === 'MONTHLY') continue; // a yearly plan paid by the month
    if ((startDate && startDate > today) || (endDate && endDate <= today)) continue;
    const territory = relationships.territory.data.id;
    const known = best.get(territory);
    if (known && known.start >= (startDate ?? '')) continue;
    const { currency } = included.get(`territories/${territory}`).attributes;
    const point = relationships[pointName].data;
    const price = Number(included.get(`${point.type}/${point.id}`).attributes.customerPrice);
    best.set(territory, { start: startDate ?? '', row: [currency, price] });
  }
  return best;
}

const groups = await list(`/v1/apps/${APP}/subscriptionGroups?limit=200`);
const subscriptions = [];
for (const group of groups.data) {
  subscriptions.push(...(await list(`/v1/subscriptionGroups/${group.id}/subscriptions?limit=200`)).data);
}
const yearly = current(
  await list(
    `/v1/subscriptions/${only(subscriptions, YEARLY)}/prices?include=territory,subscriptionPricePoint&limit=200`,
  ),
  'subscriptionPricePoint',
);

const purchases = await list(`/v1/apps/${APP}/inAppPurchasesV2?limit=200`);
const { data: { id: scheduleId } } = await get(`/v2/inAppPurchases/${only(purchases.data, LIFETIME)}/iapPriceSchedule`);
const schedule = `/v1/inAppPurchasePriceSchedules/${scheduleId}`;
const query = 'include=territory,inAppPurchasePricePoint&limit=200';
// A price set by hand for a country wins over the one Apple derives from the base country.
const lifetime = new Map([
  ...current(await list(`${schedule}/automaticPrices?${query}`), 'inAppPurchasePricePoint'),
  ...current(await list(`${schedule}/manualPrices?${query}`), 'inAppPurchasePricePoint'),
]);

const before = JSON.parse(await readFile(OUT, 'utf8')).prices;
const prices = {};
for (const [territory, { row: [currency, year] }] of yearly) {
  const code = TERRITORIES[territory];
  const once = lifetime.get(territory)?.row;
  if (!code) console.log(`${territory}: not in the list of countries, left out`);
  else if (!once || once[0] !== currency || !(year > 0 && once[1] > year)) {
    console.log(`${code}: yearly ${currency} ${year}, lifetime ${once?.join(' ')}, left out`);
  } else prices[code] = [currency, year, once[1]];
}
if (!prices.US) throw new Error('No US price, nothing written');

for (const code of new Set([...Object.keys(before), ...Object.keys(prices)])) {
  const [was, now] = [before[code], prices[code]].map((row) => row?.join(' ') ?? 'none');
  if (was !== now) console.log(`${code}: ${was} → ${now}`);
}
const rows = Object.keys(prices).sort().map((code) => `    "${code}": ${JSON.stringify(prices[code])}`);
if (process.argv.includes('--dry-run')) console.log(rows.length, 'storefronts read, nothing written.');
else {
  await writeFile(OUT, `{\n  "checked": "${today}",\n  "prices": {\n${rows.join(',\n')}\n  }\n}\n`);
  console.log(rows.length, 'storefronts written.');
}
