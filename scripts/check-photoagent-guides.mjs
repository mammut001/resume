// Run against a local production build with node scripts/check-photoagent-guides.mjs http://127.0.0.1:3000
import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
async function read(path, expected = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, expected, path);
  return response.text();
}
const homepage = await read("/photoagent/en");
const sitemap = await read("/sitemap.xml");
const links = [...homepage.matchAll(/href="(\/photoagent\/en\/guides\/[a-z-]+)"/g)].map(m => m[1]);
assert.equal(new Set(links).size, 5);
for (const path of new Set(links)) {
  const canonical = "https://cv.paytonpei.top" + path;
  assert(sitemap.includes("<loc>" + canonical + "</loc>"), path);
  const html = await read(path);
  assert(html.includes('rel="canonical" href="' + canonical + '"'));
  assert(html.includes('href="https://apps.apple.com/app/id6838622854"'));
  assert(html.includes("How did you find PhotoAgent?"));
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]);
  assert.equal(data.url, canonical);
  assert.equal(data["@type"], "Article");
  assert.equal((await fetch(new URL(new URL(data.image).pathname, origin), { method: "HEAD" })).status, 200);
  console.log("OK", path);
}
await read("/photoagent/en/guides/missing", 404);
await read(links[0].replace("/en/", "/zh/"), 404);
for (const lang of ["zh", "fr", "ja", "ko", "es"]) {
  assert(!(await read("/photoagent/" + lang)).includes("How did you find PhotoAgent?"));
}
