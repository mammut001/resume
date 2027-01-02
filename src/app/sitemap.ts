import {
  initialReleaseDate,
  releases,
} from "@/components/photoagent/changelog";
import { guidePath, guides, guideDates } from "@/components/photoagent/guides";
import {
  comparisonDate,
  comparisonPath,
} from "@/components/photoagent/comparison";
import { demoLocales, hasDemo } from "@/components/photoagent/examples";
import { toolList, toolPath } from "@/components/photoagent/tools";
import { pressLocales, pressPath } from "@/components/photoagent/press";
import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { HREFLANG, LOCALES, pageUrl } from "@/components/photoagent/site";
import {
  HREFLANG as DOGETHER_HREFLANG,
  LOCALES as DOGETHER_LOCALES,
  pageUrl as dogetherPageUrl,
} from "@/components/dogether/site";
import {
  HREFLANG as LIFEMINT_HREFLANG,
  LOCALES as LIFEMINT_LOCALES,
  pageUrl as lifemintPageUrl,
} from "@/components/lifemint/site";
import {
  TIP_TRACKER_DATE,
  TIP_TRACKER_SUBPATH,
} from "@/components/lifemint/tip-tracker";
import { PAGE_PATH as PIPISHRIMP_PATH } from "@/components/pipishrimp/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const baseUrl = "https://cv.paytonpei.top";
  // Derived from content so the sitemap is byte-identical between builds.
  const latestPostDate = new Date(posts[0]?.date || "2026-11-25");

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const publishedRelease =
    releases.find((r) => r.date)?.date ?? initialReleaseDate;
  const guideEntries = guides.flatMap(({ slug }) =>
    (["en", "zh"] as const).map((lang) => ({
      url: baseUrl + guidePath(slug, lang),
      lastModified: new Date(guideDates(slug, lang).modified),
      alternates: {
        languages: {
          en: baseUrl + guidePath(slug),
          "zh-CN": baseUrl + guidePath(slug, "zh"),
        },
      },
    })),
  );
  function productDate(lang: (typeof LOCALES)[number], subpath: string) {
    const dates = [publishedRelease];
    if (subpath === "/changelog") dates.push("2027-01-02");
    if (!subpath) dates.push("2027-01-02", ...toolList.map((tool) => tool.date));
    if (lang === "pt" || !subpath)
      dates.push(comparisonDate);
    if (!subpath && hasDemo(lang)) dates.push("2026-12-27");
    if (!subpath && (lang === "en" || lang === "zh")) {
      dates.push(...guides.map((g) => guideDates(g.slug, lang).modified));
    }
    return dates.sort().at(-1)!;
  }
  // The PhotoAgent page and changelog in each of its supported languages.
  const photoAgentEntries: MetadataRoute.Sitemap = [
    { subpath: "", priority: 0.6 },
    { subpath: "/changelog", priority: 0.4 },
  ].flatMap(({ subpath, priority }) =>
    LOCALES.map((lang) => ({
      url: `${baseUrl}${pageUrl(lang, subpath)}`,
      lastModified: new Date(productDate(lang, subpath)),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [HREFLANG[l], `${baseUrl}${pageUrl(l, subpath)}`]),
        ),
      },
    })),
  );

  // The Dogether page in English and Chinese.
  const dogetherEntries: MetadataRoute.Sitemap = DOGETHER_LOCALES.map((lang) => ({
    url: `${baseUrl}${dogetherPageUrl(lang)}`,
    lastModified: new Date("2026-11-25"),
    changeFrequency: "monthly",
    priority: 0.6,
    alternates: {
      languages: Object.fromEntries(
        DOGETHER_LOCALES.map((l) => [DOGETHER_HREFLANG[l], `${baseUrl}${dogetherPageUrl(l)}`]),
      ),
    },
  }));

  // The LifeMint page, its free tip log and its changelog in each of its six languages.
  const lifemintEntries: MetadataRoute.Sitemap = (
    [
      { subpath: "", priority: 0.6, date: TIP_TRACKER_DATE },
      { subpath: TIP_TRACKER_SUBPATH, priority: 0.6, date: TIP_TRACKER_DATE },
      { subpath: "/changelog", priority: 0.4, date: "2026-12-30" },
    ]
  ).flatMap(({ subpath, priority, date }) =>
    LIFEMINT_LOCALES.map((lang) => ({
      url: `${baseUrl}${lifemintPageUrl(lang, subpath)}`,
      lastModified: new Date(date),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          LIFEMINT_LOCALES.map((l) => [LIFEMINT_HREFLANG[l], `${baseUrl}${lifemintPageUrl(l, subpath)}`]),
        ),
      },
    })),
  );

  return [
    {
      url: baseUrl,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
          fr: `${baseUrl}/fr`,
          "zh-CN": `${baseUrl}/zh`,
        },
      },
    },
    {
      url: `${baseUrl}/fr`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: baseUrl,
          fr: `${baseUrl}/fr`,
          "zh-CN": `${baseUrl}/zh`,
        },
      },
    },
    {
      url: `${baseUrl}/zh`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: baseUrl,
          fr: `${baseUrl}/fr`,
          "zh-CN": `${baseUrl}/zh`,
        },
      },
    },
    {
      url: `${baseUrl}/posts`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kanjo`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kanjo/changelog`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "weekly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/kanjo/privacy`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/uottawa-vpn`,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/apps`,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/research/gaokaotutor`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...photoAgentEntries,
    ...guideEntries,
    ...toolList.flatMap(({ id, date }) =>
      LOCALES.map((lang) => ({
        url: baseUrl + toolPath(id, lang),
        lastModified: new Date(date),
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((l) => [HREFLANG[l], baseUrl + toolPath(id, l)]),
          ),
        },
      })),
    ),
    ...pressLocales.map((lang) => ({
      url: baseUrl + pressPath(lang),
      lastModified: new Date("2026-12-26"),
      alternates: {
        languages: Object.fromEntries(
          pressLocales.map((l) => [HREFLANG[l], baseUrl + pressPath(l)]),
        ),
      },
    })),
    ...LOCALES.map((lang) => ({
      url: baseUrl + comparisonPath(lang),
      lastModified: new Date(comparisonDate),
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [
            HREFLANG[l],
            baseUrl + comparisonPath(l),
          ]),
        ),
      },
    })),
    ...demoLocales.map(lang => ({
      url: baseUrl + "/photoagent/" + lang + "/demo",
      lastModified: new Date("2027-01-01"),
      alternates: { languages: Object.fromEntries(demoLocales.map(l => [HREFLANG[l], baseUrl + pageUrl(l, "/demo")])) },
    })),
    {
      url: `${baseUrl}/photoagent/privacy`,
      lastModified: new Date("2027-01-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/photoagent/support`,
      lastModified: new Date("2027-01-02"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/photoagent/licenses`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...lifemintEntries,
    {
      url: `${baseUrl}/lifemint/privacy`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/lifemint/support`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...["", "/about", "/features", "/architecture", "/changelog"].map((subpath) => ({
      url: `${baseUrl}${PIPISHRIMP_PATH}${subpath}`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly" as const,
      priority: subpath === "" ? 0.7 : 0.5,
    })),
    ...dogetherEntries,
    {
      url: `${baseUrl}/dogether/privacy`,
      lastModified: new Date("2026-11-21"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/dogether/support`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...postEntries,
  ];
}
