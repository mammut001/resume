// node scripts/photoagent-indexnow.mjs [--submit] [/photoagent/en ...]
// Default: audit the live PhotoAgent sitemap without notifying any provider.
// After deployment, submit only new or changed paths. https://www.indexnow.org/documentation
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import assert from "node:assert/strict";

const origin = "https://cv.paytonpei.top";
const keyLocation = origin + "/photoagent/indexnow.txt";
const { values, positionals } = parseArgs({
  options: { submit: { type: "boolean" } },
  allowPositionals: true,
});
if (values.submit && !positionals.length) {
  throw new Error("Specify the changed PhotoAgent paths to submit.");
}

async function read(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, url);
  return { text: await response.text(), headers: response.headers };
}

const sitemap = await read(origin + "/sitemap.xml");
const paths = new Set(
  [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith(origin + "/photoagent/"))
    .map((url) => url.slice(origin.length)),
);
assert(paths.size, "No PhotoAgent pages in the deployed sitemap");
const selected = positionals.length ? new Set(positionals) : paths;
const urlList = [...selected].map((path) => {
  assert(paths.has(path), "Not a published PhotoAgent sitemap path: " + path);
  return origin + path;
});

async function check(url) {
  const { text, headers } = await read(url);
  assert.match(headers.get("content-type") ?? "", /^text\/html/i, url);
  const head = text.split("</head>")[0];
  assert(head.includes('<link rel="canonical" href="' + url + '"'), "Canonical mismatch: " + url);
  const directives = head.match(/<meta [^>]*name="(?:robots|bingbot|oai-searchbot)"[^>]*>/gi) ?? [];
  assert.doesNotMatch([headers.get("x-robots-tag"), ...directives].join(" "), /\b(noindex|none)\b/i, url);
  console.log("OK", url);
}

for (let i = 0; i < urlList.length; i += 3) {
  await Promise.all(urlList.slice(i, i + 3).map(check));
}
console.log("Checked", urlList.length, "pages.");
if (!values.submit) {
  console.log("Dry run. No URLs sent.");
} else {
  const key = (await readFile(new URL("../public/photoagent/indexnow.txt", import.meta.url), "utf8")).trim();
  assert.match(key, /^[a-f0-9]{32}$/);
  assert.equal((await read(keyLocation)).text.trim(), key, "Production verification file mismatch");
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList }),
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  assert([200, 202].includes(response.status), "IndexNow HTTP " + response.status);
  console.log("IndexNow HTTP", response.status, response.status === 202 ? "Key verification pending." : "Received.");
  console.log("Indexing is not confirmed.");
}
