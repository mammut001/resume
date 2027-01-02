// With a local production server: node scripts/check-photoagent-guides.mjs http://127.0.0.1:3000
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const site = "https://cv.paytonpei.top";
const store = 'href="https://apps.apple.com/app/id6838622854"';
async function read(path, expected = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, expected, path);
  return response.text();
}
const { contact } = JSON.parse(await readFile("src/data/resume-content.json", "utf8"));
function checkFeedback(html, lang) {
  const section = visibleHtml(html).match(/<details[^>]*>\s*<summary[^>]*>(?:How did you find PhotoAgent|你是怎么发现 PhotoAgent)[\s\S]*?<\/details>/)?.[0];
  assert(section?.includes(lang === "zh" ? "发件地址" : "email address"), "email disclosure " + lang);
  const links = [...section.matchAll(/href="(mailto:[^"]+)"[^>]*>([^<]+)<\/a>/g)];
  assert.equal(links.length, 4);
  for (const [, href, label] of links) {
    const url = new URL(href.replaceAll("&amp;", "&"));
    assert.equal(url.pathname, contact.email);
    assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
    assert.equal(url.searchParams.get("body"), label);
  }
}
const root = await read("/photoagent");
assert(
  !root.includes("noindex") &&
    root.includes(store) &&
    root.includes("screenshots older than a year"),
);
const visibleHtml = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
for (const doc of ["privacy", "support"]) {
  const html = visibleHtml(await read("/photoagent/" + doc));
  const other = doc === "privacy" ? "support" : "privacy";
  for (const lang of ["en", "zh"]) {
    const section = html.split('<article id="' + lang + '"')[1]?.split("</article>")[0];
    assert(section?.includes('href="/photoagent/' + lang + '"'), doc + " home " + lang);
    const anchor = lang === "zh" ? "#zh" : "";
    assert(section.includes('href="/photoagent/' + other + anchor + '"'), doc + " cross-link " + lang);
    if (doc === "support") {
      assert(section.includes(lang === "zh" ? "保存名字" : "Save Name"), "naming action " + lang);
      assert(section.includes(lang === "zh" ? "自己创建的相册" : "albums it created"), "album scope " + lang);
      assert(section.includes("/videos/play/wwdc2021/10046/"), "Apple album guidance " + lang);
      assert(section.includes('href="/photoagent/' + lang + '/demo"'), "demo " + lang);
    }
  }
}
console.log("OK English and Chinese PhotoAgent privacy and support links");
const directory = visibleHtml(await read("/apps"));
for (const lang of ["en", "zh"]) {
  assert(directory.includes('href="/photoagent/' + lang + '/demo"'));
}
assert(visibleHtml(root).includes('href="/photoagent/en/demo"'));
const redirect = root.match(
  /<script>([^<]+location\.replace[^<]+)<\/script>/,
)?.[1];
for (const [language, expected] of [
  ["zh-CN", "zh"],
  ["fr-CA", "fr"],
  ["pt-BR", "pt"],
  ["es-DO", "es"],
  ["nl", "en"],
]) {
  let target;
  vm.runInNewContext(redirect, {
    navigator: { language },
    location: {
      search: "?pa_test=1",
      hash: "#guides",
      replace: (value) => {
        target = value;
      },
    },
  });
  assert.equal(target, "/photoagent/" + expected + "?pa_test=1#guides");
}
const sitemap = await read("/sitemap.xml");
for (const doc of ["licenses", "support"]) {
  const path = "/photoagent/" + doc;
  const date = visibleHtml(await read(path)).match(/<time dateTime="(\d{4}-\d{2}-\d{2})"/i)?.[1];
  assert(date, path + " visible date");
  const entry = sitemap.split("<url>").find((xml) => xml.includes("<loc>" + site + path + "</loc>"));
  assert(entry?.includes("<lastmod>" + date), path + " sitemap must match visible date");
}
const storefrontTitles = {
  "en": "PhotoAgent: AI Photo Assistant",
  "zh": "PhotoAgent：AI 照片助手",
  "pt": "PhotoAgent: Assistente de foto",
  "es": "PhotoAgent: Asistente de fotos",
  "ja": "PhotoAgent: AI写真アシスタント",
  "ko": "PhotoAgent: AI 사진 도우미",
  "fr": "PhotoAgent: Assistant photo IA"
};
const appId = site + "/photoagent#app";
for (const lang of ["", "en", "zh", "es", "pt", "ja", "ko", "fr"]) {
  const html = lang ? await read("/photoagent/" + lang) : root;
  const app = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]);
  assert.equal(app["@id"], appId);
  assert.equal(app["@type"], "MobileApplication");
  assert.equal(app.alternateName, storefrontTitles[lang || "en"]);
  assert.deepEqual(app.author, { "@type": "Person", name: "DONG PEI" });
  assert(visibleHtml(html).includes(app.alternateName));
  assert(visibleHtml(html).includes(app.author.name));
  assert.equal(app.downloadUrl, "https://apps.apple.com/app/id6838622854");
  assert.deepEqual(app.operatingSystem, ["iOS 26+", "iPadOS 26+"]);
  assert.equal(app.url, site + "/photoagent/" + (lang || "en"));
  if (lang) {
    const history = visibleHtml(await read("/photoagent/" + lang + "/changelog"));
    const entries = [...history.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(m => m[1]);
    const firstDated = entries.find(entry => entry.includes("<time"));
    assert(firstDated?.includes(">" + app.softwareVersion + "</h2>"), "latest published version " + lang);
    const preview = entries.find(entry => entry.includes(">1.3.0</h2>"));
    assert(preview?.includes("100") && preview.replaceAll("100", "").includes("10"), "1.3.0 allowance " + lang);
    if (!preview.includes("<time")) {
      assert.notEqual(app.softwareVersion, "1.3.0");
      assert.match(preview, /<span[^>]*>[^<]+<\/span>/);
    }
  }
  assert.match(app.softwareVersion, /^\d+\.\d+/);
  const screenshotLang = lang === "zh" ? "zh" : "en";
  assert.equal(app.screenshot, site + "/photoagent/screenshots/" + screenshotLang + "/home.webp");
  if (lang !== "en" && lang !== "zh") continue;

  // The search example must be in the HTML even without hydration.
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const section = visible.match(/<section id="search"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(section?.includes('href="/photoagent/demo/japan.zip"'));
  assert(section.includes('href="/photoagent/' + lang + '/demo"'));
  assert(section.includes(lang === "zh" ? "2016年3月在东京拍的照片" : "Photos in Tokyo in March 2016"));
  for (const i of lang === "zh" ? [1, 3] : [0, 2]) {
    assert(section.includes('href="/photoagent/demo/travel-' + i + '.webp"'));
  }
}
console.log("OK application identity and static search examples");
for (const lang of ["en", "zh"]) {
  const homepage = await read("/photoagent/" + lang);
  const links = new Set(
    [
      ...homepage.matchAll(
        /href="(\/photoagent\/(?:en|zh)\/guides\/[a-z-]+)"/g,
      ),
    ].map((m) => m[1]),
  );
  checkFeedback(homepage, lang);
  assert.equal(links.size, 8);
  assert(links.has("/photoagent/" + lang + "/guides/iphone-photo-organizer"));
  for (const path of links) {
    assert(path.startsWith("/photoagent/" + lang + "/guides/"));
    const canonical = site + path;
    const html = await read(path);
    assert(html.includes('rel="canonical" href="' + canonical + '"'));
    assert(html.includes(store));
    assert(
      html.includes(
        lang === "en"
          ? "How did you find PhotoAgent?"
          : "你是怎么发现 PhotoAgent 的？",
      ),
    );
    checkFeedback(html, lang);
    assert(html.includes(lang === "en" ? "Copy guide link" : "复制指南链接"));
    if (path.endsWith("/siri-photo-shortcuts")) {
      const content = visibleHtml(html);
      const phrases = lang === "zh"
        ? ["问问 PhotoAgent", "用 PhotoAgent 清理旧截图", "用 PhotoAgent 找重复照片", "用 PhotoAgent 找大视频"]
        : ["ask PhotoAgent", "Clean up old screenshots with PhotoAgent", "Find duplicates with PhotoAgent", "Find large videos with PhotoAgent"];
      for (const phrase of phrases) assert(content.includes(phrase), phrase);
      assert(content.includes('href="/photoagent/' + lang + '/guides/delete-old-screenshots#sample"'));
    }
    if (path.endsWith("/delete-old-screenshots")) assert(visibleHtml(html).includes('id="sample"'));
    if (path.endsWith("/iphone-photo-organizer")) {
      assert(html.includes('href="/photoagent/' + lang + '/demo"'));
      assert(html.includes("iOS 26"));
      assert(html.includes(lang === "en" ? "five photos" : "每天 5 张"));
    }
    assert(
      html.includes(
        'href="' +
          path.replace("/" + lang + "/", lang === "zh" ? "/en/" : "/zh/") +
          '"',
      ),
    );
    const data = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1],
    );
    assert.equal(data.url, canonical);
    assert.equal(data["@type"], "Article");
    assert.equal(data.about["@id"], appId);
    assert(data.dateModified >= data.datePublished);
    const entry = sitemap
      .split("<url>")
      .find((x) => x.includes("<loc>" + canonical + "</loc>"));
    assert(entry?.includes("<lastmod>" + data.dateModified));
    assert.equal(
      (
        await fetch(new URL(new URL(data.image).pathname, origin), {
          method: "HEAD",
        })
      ).status,
      200,
    );
    if (path.endsWith("/delete-old-screenshots"))
      assert(
        html.includes("screenshot-samples.zip") &&
          html.includes("一年前的截图"),
      );
    console.log("OK", path);
  }
}
const archive = await fetch(
  new URL("/photoagent/screenshot-samples.zip", origin),
);
assert.equal(archive.status, 200);
assert.equal(
  Buffer.from(await archive.arrayBuffer()).readUInt32LE(),
  0x04034b50,
);
await read("/photoagent/en/guides/missing", 404);
await read("/photoagent/fr/guides/private-photo-search", 404);
for (const lang of ["fr", "ja", "ko", "es"]) {
  assert(
    !(await read("/photoagent/" + lang)).includes(
      "How did you find PhotoAgent?",
    ),
  );
}

for (const lang of ["en", "zh", "pt", "es"]) {
  const path = "/photoagent/" + lang + "/demo";
  assert((await read("/photoagent/" + lang)).includes('href="' + path + '"'));
  const entry = sitemap.split("<url>").find((xml) => xml.includes("<loc>" + site + path + "</loc>"));
  const modified = entry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  assert(Date.parse(modified) >= Date.parse("2027-01-01"), path + " lastmod after Maps clarification");
  const demo = visibleHtml(await read(path));
  const support = "/photoagent/support" + (lang === "zh" ? "#zh" : "");
  assert(demo.includes('href="' + support + '"'), path + " support link");
  for (const [locale, code] of Object.entries({ en: "en", zh: "zh-CN", pt: "pt-BR", es: "es" })) {
    assert(demo.includes('hrefLang="' + code + '" href="' + site + '/photoagent/' + locale + '/demo"'));
  }
  if (lang === "pt" || lang === "es") {
    assert(demo.includes('href="/photoagent/' + lang + '/compare"'));
    assert(demo.includes(lang === "pt" ? "data e local" : "fecha y lugar"));
    assert(demo.includes("iCloud") && demo.includes("Mapas"));
  }
  assert(demo.includes('rel="canonical" href="' + site + path + '"'));
  assert(
    demo.includes("2016年3月在东京拍的照片") &&
      demo.includes("Photos in Tokyo in March 2016"),
  );
  assert.equal(demo.match(/aria-controls="recorded-result"/g)?.length, 10);
  assert.equal(demo.match(/aria-pressed="true"/g)?.length, 1);
  assert(
    demo.includes('href="/photoagent/demo/japan.zip"') && demo.includes(store),
  );
}
await read("/photoagent/fr/demo", 404);
for (let i = 0; i < 8; i++) {
  const r = await fetch(
    new URL("/photoagent/demo/travel-" + i + ".webp", origin),
    { method: "HEAD" },
  );
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "image/webp");
}
const japan = await fetch(new URL("/photoagent/demo/japan.zip", origin));
assert.equal(Buffer.from(await japan.arrayBuffer()).readUInt32LE(), 0x04034b50);
console.log("OK four-language search demo, recorded screenshots and Japan ZIP");

for (const [lang, tag] of Object.entries({
  en: "en",
  zh: "zh-CN",
  pt: "pt-BR",
  es: "es",
  ja: "ja",
  ko: "ko",
  fr: "fr",
})) {
  const home = "/photoagent/" + lang;
  const path = home + "/compare";
  const html = await read(home);
  assert(html.includes('href="' + path + '"'));
  const page = await read(path);
  assert(page.includes('<html lang="' + tag + '"'));
  assert(page.includes('rel="canonical" href="' + site + path + '"'));
  assert(
    page.includes("support.apple.com/") && page.includes("www.hashphotos.app/"),
  );
  const title = page.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title?.includes("HashPhotos") && title.includes("PhotoAgent"), path);
  assert.equal(page.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1], title, path);
  assert(page.includes('property="og:title" content="' + title + '"'), path);
  const captures = lang === "zh" ? [1, 3, 7] : [0, 2, 6];
  const rows = visibleHtml(page).match(/<tr[^>]*>.*?<\/tr>/gs) ?? [];
  for (const [i, image] of captures.entries()) {
    const path = "/photoagent/demo/travel-" + image + ".webp";
    const row = rows.find((r) => r.includes('href="' + path + '"'));
    const count = row?.match(/<td[^>]*>(.*?)<\/td>/s)?.[1].replace(/<!--.*?-->/gs, "").trim();
    assert.equal(count, i === 1 ? "3/8" : "4/8", lang + " " + path);
    assert.equal((await fetch(new URL(path, origin), { method: "HEAD" })).status, 200);
  }
  const demoLang = ["en", "zh", "pt", "es"].includes(lang) ? lang : "en";
  assert(visibleHtml(page).includes('href="/photoagent/' + demoLang + '/demo"'), path);
  assert(page.includes(store) && page.includes('data-placement="compare"'));
  for (const id of ["1510944943", "1277110040", "1583884012"])
    assert(page.includes("https://apps.apple.com/us/app/") && page.includes("/id" + id + '"'));
  assert(sitemap.includes("<loc>" + site + path + "</loc>"));
  for (const other of ["pt", "es", "en", "zh", "ja", "ko", "fr"]) {
    assert(
      page.includes('href="' + site + "/photoagent/" + other + '/compare"'),
    );
  }
  if (lang === "pt" || lang === "es") {
    assert(html.includes('<html lang="' + tag + '"'));
    assert(
      html.includes('id="search"') &&
        html.includes('href="/photoagent/demo/japan.zip"'),
    );
    assert(html.includes("travel-0.webp") && html.includes("travel-2.webp"));
    assert(
      html.includes(store) &&
        html.includes("5 fotos") &&
        html.includes("iOS 26"),
    );
    assert((await read(home + "/changelog")).includes("1.1.1"));
  }
  console.log("OK", path);
}
for (const lang of ["en", "zh", "pt", "es"]) {
  const home = "/photoagent/" + lang;
  const path = home + "/press";
  const html = await read(path);
  assert((await read(home)).includes('href="' + path + '"'));
  assert(html.includes('rel="canonical" href="' + site + path + '"'));
  assert(sitemap.includes("<loc>" + site + path + "</loc>"));
  assert(html.includes(store) && html.includes('data-placement="press"'));
  assert(html.includes('href="mailto:') && html.includes("CREDITS.txt"));
  const shots = lang === "zh" ? [1, 3] : [0, 2];
  for (const file of ["icon.webp", "demo/japan.zip", ...shots.map(i => "demo/travel-" + i + ".webp")]) {
    assert(html.includes('href="/photoagent/' + file + '"'));
    assert.equal((await fetch(new URL("/photoagent/" + file, origin), {method:"HEAD"})).status, 200);
  }
  console.log("OK", path);
}
await read("/photoagent/fr/press", 404);

// Pro prices: static pages carry the US price, /photoagent/price answers for the visitor's country.
const { prices } = JSON.parse(
  await readFile(new URL("../src/components/photoagent/prices.json", import.meta.url), "utf8"),
);
const [, yearly, lifetime] = prices.US;
const line = "(United States): $" + yearly + " a year, or $" + lifetime + " once";
assert((await read("/photoagent/en")).includes(line));
const comparePage = await read("/photoagent/en/compare");
assert(comparePage.includes(line));
assert(comparePage.includes("Yearly ($" + yearly + ") or one-time purchase ($" + lifetime + ")"));
async function price(country, lang = "en") {
  const headers = country ? { "x-vercel-ip-country": country } : {};
  const response = await fetch(new URL("/photoagent/price?lang=" + lang, origin), { headers });
  return response.json();
}
const us = await price();
assert.equal(us.country, "United States");
for (const code of ["AQ", "XX", "constructor"]) assert.deepEqual(await price(code), us);
assert.equal((await price("BR", "pt")).country, "Brasil");
for (const code of Object.keys(prices)) {
  const local = await price(code);
  assert(/[0-9]/.test(local.yearly) && local.yearly !== local.lifetime, code);
}
console.log("OK prices for", Object.keys(prices).length, "countries");

// The free web tools, the home page questions and llms.txt.
const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
function checkFaq(html, faq, least = 9) {
  assert(faq.mainEntity.length >= least);
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    // Structured answers must be the ones a reader sees.
    assert(visibleHtml(html).includes(escaped(name)), name);
    assert(visibleHtml(html).includes(escaped(acceptedAnswer.text)), acceptedAnswer.text);
  }
}
const llms = await read("/llms.txt");
const tags = { en: "en", zh: "zh-CN", ja: "ja", ko: "ko", es: "es", pt: "pt-BR", fr: "fr" };
for (const lang of Object.keys(tags)) {
  const home = await read("/photoagent/" + lang);
  for (const slug of ["similar-photo-finder", "photo-location-remover", "photo-date-changer"]) {
    const path = "/photoagent/" + lang + "/" + slug;
    const html = await read(path);
    const [tool, faq] = jsonLd(html)[0]["@graph"];
    assert.equal(tool["@type"], "WebApplication");
    assert.equal(tool.offers.price, 0);
    assert.equal(tool.inLanguage, tags[lang]);
    checkFaq(html, faq, 6);
    assert(html.includes('<html lang="' + tags[lang] + '"'));
    assert(html.includes('rel="canonical" href="' + site + path + '"'));
    for (const [other, tag] of Object.entries(tags)) {
      assert(html.includes('hrefLang="' + tag + '" href="' + site + "/photoagent/" + other + "/" + slug + '"'));
    }
    assert(sitemap.includes("<loc>" + site + path + "</loc>"));
    assert(llms.includes(site + path));
    assert(home.includes('href="' + path + '"'));
    console.log("OK", path);
  }
  const [app, homeFaq] = jsonLd(home);
  assert.deepEqual(app.offers.map((o) => o.price), [0, prices.US[1], prices.US[2]]);
  checkFaq(home, homeFaq);
  assert(homeFaq.mainEntity.some(({ acceptedAnswer: { text } }) =>
    text.includes("iCloud") && text.includes("PhotoAgent")), "iCloud sync clarification " + lang);
  assert(homeFaq.mainEntity.some(({ acceptedAnswer: { text } }) =>
    text.includes(app.alternateName) && text.includes(app.author.name)), "store identity " + lang);
}
for (const lang of Object.keys(tags)) {
  const html = await read("/photoagent/" + lang + "/compare");
  checkFaq(html, jsonLd(html)[0], 5);
}
for (const [, url] of llms.matchAll(/\]\((https:\/\/cv\.paytonpei\.top[^)]*)\)/g)) {
  await read(new URL(url).pathname);
}
console.log("OK llms.txt links");

// The location remover, on its own sample photo.
const { readDetails, withoutLocation } = await import("../src/components/photoagent/photo-location.ts");
const samplePhoto = new Uint8Array(
  await (await fetch(new URL("/photoagent/finder/sample-with-location.jpg", origin))).arrayBuffer(),
);
const before = readDetails(samplePhoto);
assert(before.location && before.taken);
assert.deepEqual(readDetails(withoutLocation(samplePhoto)), { ...before, location: null });
assert.deepEqual(readDetails(withoutLocation(samplePhoto, true)), { location: null, taken: null, camera: null });
assert.equal(readDetails(new Uint8Array([1, 2, 3])), null);
assert.throws(() => withoutLocation(samplePhoto.subarray(0, 5000)));
console.log("OK location remover");

// The same for HEIC, on a small CC0 photo with a location in its Exif and a city in its XMP.
const heic = new Uint8Array(await readFile(new URL("fixtures/location.heic", import.meta.url)));
const cleaned = withoutLocation(heic);
assert(readDetails(heic).location && Buffer.from(heic).includes("Nara"));
assert.deepEqual(readDetails(cleaned), { ...readDetails(heic), location: null });
assert(!Buffer.from(cleaned).includes("Nara"));
assert.equal(cleaned.length, heic.length);
assert.deepEqual(readDetails(withoutLocation(heic, true)), { location: null, taken: null, camera: null });
console.log("OK location remover, HEIC");

// The date changer: a photo with a date, one without, and HEIC.
const { canSetDate, parseTaken, withDate } = await import("../src/components/photoagent/photo-date.ts");
const day = Date.UTC(1987, 5, 14, 9, 30, 5);
const plain = new Uint8Array(await readFile(new URL("../public/photoagent/finder/fuji.jpg", import.meta.url)));
assert.equal(readDetails(plain).taken, null);
for (const photo of [samplePhoto, plain, withoutLocation(samplePhoto, true), heic]) {
  assert(canSetDate(photo));
  const old = readDetails(photo);
  assert.deepEqual(readDetails(withDate(photo, day)), { ...old, taken: "1987:06:14 09:30:05" });
}
assert(!canSetDate(withoutLocation(heic, true)));
assert.equal(parseTaken("0000:00:00 00:00:00"), null);
assert.throws(() => withDate(samplePhoto, NaN));
console.log("OK date changer");

// Every page below a language's home page says where it sits.
const listed = (await read("/sitemap.xml")).matchAll(/<loc>https:\/\/cv\.paytonpei\.top(\/photoagent\/(?:en|zh|ja|ko|es|pt|fr)\/[^<]+)/g);
const inner = [...listed].map((m) => m[1]);
assert(inner.length > 40);
await Promise.all(inner.map(async (path) => {
  const crumbs = jsonLd(await read(path)).filter((data) => data["@type"] === "BreadcrumbList");
  assert.equal(crumbs.length, 1, path);
  assert.equal(crumbs[0].itemListElement[1].item, "https://cv.paytonpei.top" + path);
}));
console.log("OK breadcrumbs on " + inner.length + " pages");
