import type { Metadata } from "next";
import Image from "next/image";
import { TextLink } from "@/components/app-docs";
import AppleLogo from "@/components/photoagent/AppleLogo";
import { RESUME_DATA } from "@/data/resume-data";

export const metadata: Metadata = {
  title: "Apps",
  description: `iPhone apps by ${RESUME_DATA.name} on the App Store: PhotoAgent, Dogether and LifeMint, with screenshots and technical highlights.`,
  alternates: {
    canonical: "/apps",
  },
  openGraph: {
    type: "website",
    siteName: "Apps",
    url: "/apps",
    title: "Apps",
    description: `iPhone apps by ${RESUME_DATA.name} on the App Store: PhotoAgent, Dogether and LifeMint, with screenshots and technical highlights.`,
    images: [RESUME_DATA.avatarUrl],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apps",
    description: `iPhone apps by ${RESUME_DATA.name} on the App Store: PhotoAgent, Dogether and LifeMint, with screenshots and technical highlights.`,
    images: [RESUME_DATA.avatarUrl],
  },
};

type Bilingual = { en: string; zh: string };

type ShowcaseApp = {
  name: string;
  icon: string;
  tagline: Bilingual;
  platforms: string;
  appStore: string;
  site: string;
  privacy: string;
  support: string;
  screenshots: { src: string; alt: string; width: number; height: number }[];
  highlights: Bilingual[];
  stack: string[];
};

// Live on the App Store, the AI one first.
const SHOWCASE: ShowcaseApp[] = [
  {
    name: "PhotoAgent",
    icon: "/photoagent/icon.webp",
    tagline: {
      en: "Find or clean up photos with one sentence. The AI runs on the iPhone, and no photo leaves it.",
      zh: "一句话找照片、清理照片。AI 全部在 iPhone 本机运行，照片不出手机。",
    },
    platforms: "iPhone",
    appStore: "https://apps.apple.com/app/id6838622854",
    site: "/photoagent",
    privacy: "/photoagent/privacy",
    support: "/photoagent/support",
    screenshots: [
      { src: "/photoagent/screenshots/en/home.webp", alt: "PhotoAgent home with a typed request", width: 660, height: 1434 },
      { src: "/photoagent/screenshots/en/results.webp", alt: "PhotoAgent search results", width: 660, height: 1434 },
      { src: "/photoagent/screenshots/en/review.webp", alt: "PhotoAgent review before deleting", width: 660, height: 1434 },
    ],
    highlights: [
      {
        en: "Hybrid request parsing: deterministic rules answer at once in many languages, and Apple's on-device Foundation Models LLM reads what the rules cannot, within a 1.5 s deadline. The model only fills a fixed, typed form (action, topics, place, period, keeps); retrieval stays in the index.",
        zh: "混合式语义解析：规则引擎多语言即时出结果，规则读不懂的句子交给 Apple 端侧大模型（Foundation Models），1.5 秒内补全。模型只负责填一张固定的结构化表单（动作、主题、地点、时间、保留项），检索仍由索引完成。",
      },
      {
        en: "On-device multimodal retrieval: Vision classifier labels, SigLIP 2 image embeddings in Core ML (delivered as an Apple-hosted asset pack), and English and Chinese photo captions written by the on-device LLM and embedded with NaturalLanguage for vector search.",
        zh: "端侧多模态检索：Vision 分类标签 + Core ML 版 SigLIP 2 图像向量（通过 Apple 托管资源包下发）+ 端侧大模型为每张照片写的中英文描述，再用 NaturalLanguage 生成句向量做向量检索。",
      },
      {
        en: "Safe by design for a destructive action: a model guess never widens a deletion, an unread date or negation makes a deletion find nothing, and every delete goes through review, an in-app confirmation and the system prompt. Favorites and last week's photos are protected by default.",
        zh: "删除操作的安全设计：模型的猜测永远不会扩大删除范围，读不懂的日期或否定词直接让删除落空；每次删除都要经过人工挑选、App 内确认和系统确认三道关，收藏和最近 7 天的照片默认受保护。",
      },
      {
        en: "Place search through a resolver chain (home and work inferred from the library, a built-in directory, a gazetteer, then MapKit), so \"photos I took at Carleton University\" becomes a 900 m circle around the campus.",
        zh: "地点搜索走一条解析链（从相册推断家和公司、内置地点表、地名库，最后才查 MapKit），「我在卡尔顿大学拍的照片」会变成校园周围 900 米的范围。",
      },
    ],
    stack: ["Swift", "SwiftUI", "Foundation Models", "Core ML", "SigLIP 2", "Vision", "NaturalLanguage", "PhotoKit", "App Intents"],
  },
  {
    name: "Dogether",
    icon: "/dogether/apple-touch-icon.png",
    tagline: {
      en: "Shared plans for families and friends: who does what and when, synced between everyone's iPhones.",
      zh: "家人朋友的共享计划：谁做什么、什么时候做，在每个人的 iPhone 之间同步。",
    },
    platforms: "iPhone · iPad",
    appStore: "https://apps.apple.com/app/id6804425374",
    site: "/dogether",
    privacy: "/dogether/privacy",
    support: "/dogether/support",
    screenshots: [
      { src: "/dogether/screenshots/01-together-home.webp", alt: "Dogether home with the week schedule", width: 720, height: 1564 },
      { src: "/dogether/screenshots/02-plan-detail.webp", alt: "Dogether plan detail", width: 720, height: 1564 },
      { src: "/dogether/screenshots/03-activity.webp", alt: "Dogether activity feed", width: 720, height: 1564 },
    ],
    highlights: [
      {
        en: "Local-first: SwiftData on the device, synced through CloudKit's CKSyncEngine with hand-written record mappers, and shared between Apple accounts with CKShare. No server of my own and no sign-up.",
        zh: "本地优先：数据存在设备上的 SwiftData，通过 CloudKit 的 CKSyncEngine 和手写的记录映射同步，用 CKShare 在不同 Apple 账号之间共享。没有自建服务器，也不用注册。",
      },
      {
        en: "New features after launch without a schema migration: new data, such as item end times, travels as extra CloudKit fields that older app versions keep untouched, so a plan shared across app versions stays in sync.",
        zh: "上线后加功能不动数据库结构：比如事项的结束时间作为额外的 CloudKit 字段同步，旧版本会原样保留，同一个计划里新旧版本混用也不会丢数据。",
      },
      {
        en: "Six languages, assignment and confirmation flows, a week schedule, repeat rules and widgets, with 360+ unit tests and UI tests that include accessibility audits. Builds ship through Xcode Cloud.",
        zh: "支持 6 种语言，有指派、确认、周视图、重复规则和桌面组件；360 多个单元测试加界面测试（含无障碍审查），通过 Xcode Cloud 自动打包发布。",
      },
    ],
    stack: ["Swift", "SwiftUI", "SwiftData", "CloudKit", "CKSyncEngine", "CKShare", "WidgetKit", "Xcode Cloud"],
  },
  {
    name: "LifeMint",
    icon: "/lifemint/lifemint-icon.webp",
    tagline: {
      en: "Tips, shifts and pay tracker for iPhone, iPad and Apple Watch.",
      zh: "小费、排班与工资记录，支持 iPhone、iPad 和 Apple Watch。",
    },
    platforms: "iPhone · iPad · Apple Watch",
    appStore: "https://apps.apple.com/app/id6759029810",
    site: "/lifemint",
    privacy: "/lifemint/privacy",
    support: "/lifemint/support",
    screenshots: [
      { src: "/lifemint/screenshots/iphone/home.webp", alt: "LifeMint home", width: 720, height: 1560 },
      { src: "/lifemint/screenshots/iphone/records-analytics.webp", alt: "LifeMint earnings analytics", width: 720, height: 1560 },
      { src: "/lifemint/screenshots/iphone/pay-schedule.webp", alt: "LifeMint pay schedule", width: 720, height: 1560 },
    ],
    highlights: [
      {
        en: "Two-way iPhone and Apple Watch sync with WatchConnectivity.",
        zh: "用 WatchConnectivity 做 iPhone 与 Apple Watch 双向同步。",
      },
      {
        en: "Live Activities and widgets, and StoreKit 2 in-app purchases.",
        zh: "实时活动和桌面组件，StoreKit 2 内购。",
      },
      {
        en: "Earnings, goals and pay schedules in three languages: English, French and Chinese.",
        zh: "收入、目标和发薪周期，支持中英法三种语言。",
      },
    ],
    stack: ["Swift", "SwiftUI", "StoreKit 2", "WidgetKit", "Live Activities", "WatchConnectivity", "watchOS"],
  },
];

// Not on the App Store yet; listed for its privacy policy.
const OTHER_APPS = [
  {
    name: "Kanjo",
    summary: "AI coding cost ledger for Mac, with an iPhone companion. AI 编码成本账本。",
    privacy: "/kanjo/privacy",
  },
];

function AppCard({ app }: { app: ShowcaseApp }) {
  return (
    <section aria-labelledby={`app-${app.name}`} className="space-y-5 border-b border-border/60 pb-12">
      <div className="flex items-center gap-4">
        <Image
          src={app.icon}
          alt=""
          width={64}
          height={64}
          className="h-14 w-14 rounded-[22%] border border-border/60 sm:h-16 sm:w-16"
        />
        <div className="min-w-0">
          <h2 id={`app-${app.name}`} className="text-xl font-bold tracking-tight sm:text-2xl">
            {app.name}
          </h2>
          <p className="text-sm text-muted-foreground">{app.platforms}</p>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-base sm:text-lg">{app.tagline.en}</p>
        <p className="text-sm text-muted-foreground sm:text-base">{app.tagline.zh}</p>
      </div>

      <div className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {app.screenshots.map((shot) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 640px) 220px, 44vw"
            className="h-auto w-[44vw] shrink-0 snap-start rounded-2xl border border-border/60 sm:w-full"
          />
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Technical highlights · 技术亮点
        </h3>
        <ul className="list-disc space-y-3 pl-5 text-sm sm:text-base">
          {app.highlights.map((item) => (
            <li key={item.en} className="space-y-1">
              <p>{item.en}</p>
              <p className="text-muted-foreground">{item.zh}</p>
            </li>
          ))}
        </ul>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
        {app.stack.map((tech) => (
          <li key={tech} className="rounded-md border border-border/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
            {tech}
          </li>
        ))}
      </ul>

      <p className="text-sm sm:text-base">
        <AppleLogo className="mr-1 inline size-4 -translate-y-0.5" />
        <TextLink href={app.appStore}>App Store</TextLink>
        {" · "}
        <TextLink href={app.site}>Website · 介绍页</TextLink>
        {" · "}
        <TextLink href={app.privacy}>Privacy · 隐私政策</TextLink>
        {" · "}
        <TextLink href={app.support}>Support · 支持</TextLink>
      </p>
    </section>
  );
}

export default function AppsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[720px] bg-background px-4 py-8 font-sans text-foreground antialiased sm:px-6 sm:py-12">
      <header className="space-y-3 border-b border-border/60 pb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">Apps</h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          iPhone apps I designed, built and shipped to the App Store on my own.
          我独立设计、开发并上架 App Store 的 iPhone 应用。
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {SHOWCASE.map((app) => (
          <AppCard key={app.name} app={app} />
        ))}
      </div>

      <section aria-labelledby="other-apps" className="mt-10 space-y-4">
        <h2 id="other-apps" className="text-lg font-semibold tracking-tight">
          Other apps · 其他应用
        </h2>
        <ul className="space-y-4">
          {OTHER_APPS.map((app) => (
            <li key={app.name} className="space-y-1">
              <h3 className="font-semibold">{app.name}</h3>
              <p className="text-sm text-muted-foreground sm:text-base">{app.summary}</p>
              <p className="text-sm sm:text-base">
                <TextLink href={app.privacy}>Privacy Policy · 隐私政策</TextLink>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:text-sm">
        <TextLink href="/">Résumé</TextLink>
      </p>
    </main>
  );
}
