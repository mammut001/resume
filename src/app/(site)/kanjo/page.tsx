import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, TextLink } from "@/components/app-docs";
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  BREW_COMMAND,
  GITHUB_URL,
  ISSUES_URL,
  KANJO_PATH,
  RELEASES_URL,
} from "@/components/kanjo/site";
import AppleLogo from "@/components/photoagent/AppleLogo";

const title = "Kanjo — AI coding cost per repo";
const description =
  "Kanjo for iPhone shows what your AI coding agents cost per git repository: total cost, tokens and sessions, split by project, agent and model. Free and open source, synced through your own iCloud.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: KANJO_PATH },
  openGraph: {
    type: "website",
    siteName: "Kanjo",
    url: KANJO_PATH,
    title,
    description,
    images: [
      {
        url: "/kanjo/og.webp",
        width: 1200,
        height: 630,
        alt: "Kanjo: how much AI money did each repo cost?",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/kanjo/og.webp"],
  },
};

type Bilingual = { en: string; zh: string };

const FEATURES: { name: Bilingual; body: Bilingual }[] = [
  {
    name: { en: "Overview", zh: "总览" },
    body: {
      en: "Total cost and tokens for today, 7 days, 30 days or all time.",
      zh: "今天、7 天、30 天或全部时间的总花费和 token。",
    },
  },
  {
    name: { en: "Projects", zh: "项目" },
    body: {
      en: "What each git repository cost across every agent you used on it.",
      zh: "每个 git 仓库在所有 AI 工具上的累计花费。",
    },
  },
  {
    name: { en: "Models", zh: "模型" },
    body: {
      en: "Which models did the work, and how much of it.",
      zh: "哪些模型干了最多的活，分别花了多少。",
    },
  },
  {
    name: { en: "Subscriptions", zh: "订阅" },
    body: {
      en: "What your plan's usage would have cost on API billing, and your 5-hour and weekly quota.",
      zh: "订阅期内的用量换成 API 价格值多少钱，以及 5 小时和每周额度。",
    },
  },
];

const STEPS: { name: Bilingual; body: Bilingual }[] = [
  {
    name: { en: "Your Mac reads its own logs", zh: "Mac 读取本机日志" },
    body: {
      en: "Kanjo for Mac reads the logs your coding agents already keep on your Mac and computes usage from token counts, file paths and timestamps. It never stores conversation text.",
      zh: "Mac 版 Kanjo 读取 AI 编程工具已保存在你 Mac 上的日志，只根据 token 数、文件路径和时间戳计算用量，从不保存对话内容。",
    },
  },
  {
    name: { en: "Every session goes to a repo", zh: "每个会话归属到一个仓库" },
    body: {
      en: "A session is attributed by the files it touched, and a project is identified by its git remote, so worktrees and clones count as one project. The totals reconcile on screen, with an explicit bucket for what could not be attributed.",
      zh: "会话按实际读写的文件归属，项目以 git remote 识别，worktree 和多份克隆计为同一个项目。无法归属的花费单独显示，屏幕上的数字始终对得上。",
    },
  },
  {
    name: { en: "Your iPhone reads the snapshot", zh: "iPhone 读取快照" },
    body: {
      en: "The Mac app writes a usage snapshot to your own iCloud private database, and Kanjo for iPhone reads it. There is no account and no server of mine.",
      zh: "Mac 版把用量快照写进你自己的 iCloud 私有数据库，iPhone 版读出来展示。没有账号，也没有自建服务器。",
    },
  },
];

const PRIVACY: Bilingual[] = [
  {
    en: "No account, no server operated by me, no analytics, no advertising, no tracking across apps or websites.",
    zh: "没有账号，开发者不运营任何服务器，没有统计分析，没有广告，也不跨 App 或网站追踪。",
  },
  {
    en: "The snapshot lives in your own iCloud private database, which I cannot access. It holds usage totals and the names of your projects, tools and models, never conversation text.",
    zh: "快照存在你自己的 iCloud 私有数据库里，开发者无法访问。它只包含用量汇总和项目、工具、模型的名称，不包含任何对话内容。",
  },
  {
    en: "Quota lookups are optional: Kanjo can ask each provider for your usage with the credentials those tools already keep on your Mac. Credentials stay in memory and go only to that provider; no_network = true turns all of it off.",
    zh: "额度查询是可选的：Kanjo 可以用这些工具已保存在你 Mac 上的凭据，直接向对应服务商查询用量。凭据只保存在内存中，只发给对应的服务商；设置 no_network = true 可全部关闭。",
  },
];

const AGENTS = [
  "Claude Code",
  "Codex CLI",
  "Gemini / Antigravity",
  "Grok CLI",
  "Qwen Code",
  "OpenCode",
  "Copilot CLI",
  "Command Code",
  "MiniMax",
  "Kimi Code",
  "Qoder CLI",
  "CodeBuddy",
  "Devin",
  "Hermes",
];

const SCREENSHOTS: {
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [
  {
    src: "/kanjo/screenshots/overview-dark.webp",
    alt: "Kanjo overview: total cost, subscription value and a treemap of repositories by cost",
    width: 720,
    height: 1520,
  },
  {
    src: "/kanjo/screenshots/agents-dark.webp",
    alt: "Kanjo agents view: tokens, cost and quota bars for each agent",
    width: 720,
    height: 1446,
  },
  {
    src: "/kanjo/screenshots/detail-light.webp",
    alt: "Kanjo project detail: tokens by type, agent, model, day and branch",
    width: 720,
    height: 1800,
  },
  {
    src: "/kanjo/screenshots/quota-hover-claude.webp",
    alt: "Quota card on hover: 5-hour and weekly windows for a Claude plan",
    width: 720,
    height: 1150,
  },
  {
    src: "/kanjo/screenshots/mosaic-hover.webp",
    alt: "Treemap hover card: per-agent cost and tokens for one repository",
    width: 720,
    height: 1700,
  },
  {
    src: "/kanjo/screenshots/disk-light.webp",
    alt: "Kanjo disk page: how much space each agent's logs and caches take",
    width: 720,
    height: 1608,
  },
];

export default function KanjoPage() {
  return (
    <main
      id="main-content"
      className="mx-auto min-h-screen w-full max-w-[960px] bg-background px-4 py-8 font-sans text-foreground antialiased sm:px-6 sm:py-12"
    >
      <header className="space-y-6 border-b border-border/60 pb-10">
        <div className="flex items-center gap-4">
          <Image
            src="/kanjo/icon.webp"
            alt=""
            width={72}
            height={72}
            priority
            className="h-16 w-16 rounded-[22%] border border-border/60 sm:h-[72px] sm:w-[72px]"
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
              Kanjo 勘定
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              AI coding cost per repo · 每个 git 仓库的 AI 成本账本
            </p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-lg sm:text-xl">
            How much did your AI coding agents cost, per project?
          </p>
          <p className="text-base text-muted-foreground sm:text-lg">
            你的 AI 编程助手，每个项目花了多少钱？
          </p>
        </div>

        <p className="max-w-[720px] text-sm leading-relaxed text-muted-foreground sm:text-base">
          Kanjo for iPhone shows the numbers Kanjo for Mac works out from your
          local agent logs: total cost, tokens, sessions, and the split by
          project, agent and model.
          <br />
          Kanjo iPhone 版展示 Mac 版 Kanjo 根据本机 AI 编程工具日志算出的结果：总花费、token、会话数，以及按项目、按工具、按模型的拆分。
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {APP_STORE_LIVE ? (
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              <AppleLogo className="size-4" />
              Download on the App Store · App Store 下载
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-2 rounded-lg border border-border/60 px-4 py-2 text-sm font-medium text-muted-foreground"
            >
              <AppleLogo className="size-4" />
              App Store · 即将上架
            </span>
          )}
          <span className="text-sm sm:text-base">
            <ExternalLink href={RELEASES_URL}>
              Kanjo for Mac · Mac 版下载
            </ExternalLink>
            {" · "}
            <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
          </span>
        </div>

        <p className="text-xs text-muted-foreground sm:text-sm">
          Free and open source (MIT). The iPhone app is a read-only companion to
          Kanjo for Mac, which does the work on your Mac.
          <br />
          免费开源（MIT）。iPhone 版是 Mac 版的只读配套 App，所有计算都在你的 Mac 上完成。
        </p>
      </header>

      <section aria-labelledby="features" className="mt-10 space-y-5">
        <h2
          id="features"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          What the iPhone app shows · iPhone 版展示什么
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <li
              key={feature.name.en}
              className="rounded-lg border border-border/60 p-4"
            >
              <h3 className="font-semibold">
                {feature.name.en} · {feature.name.zh}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {feature.body.en}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {feature.body.zh}
              </p>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Home and Lock Screen widgets show the same numbers. With no snapshot
          in iCloud, tap Preview Sample Data to try the full interface.
          <br />
          主屏和锁屏小组件显示同样的数据。iCloud 里还没有快照时，点 Preview Sample Data 就能体验完整界面。
        </p>
      </section>

      <section aria-labelledby="how" className="mt-12 space-y-5">
        <h2 id="how" className="text-xl font-semibold tracking-tight sm:text-2xl">
          How it works · 工作方式
        </h2>
        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li key={step.name.en} className="flex gap-4">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border/60 font-mono text-sm text-muted-foreground"
              >
                {index + 1}
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold">
                  {step.name.en} · {step.name.zh}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {step.body.en}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.body.zh}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="privacy" className="mt-12 space-y-5">
        <h2
          id="privacy"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          Private by design · 隐私优先
        </h2>
        <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {PRIVACY.map((item) => (
            <li key={item.en}>
              <p>{item.en}</p>
              <p className="text-muted-foreground/80">{item.zh}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm sm:text-base">
          <TextLink href="/kanjo/privacy">
            Privacy Policy · 隐私政策
          </TextLink>
        </p>
      </section>

      <section aria-labelledby="numbers" className="mt-12 space-y-3">
        <h2
          id="numbers"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          What the numbers mean · 数字代表什么
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Every amount is an API-equivalent estimate: tokens × public API price.
          It is what the same work would have cost on pay-as-you-go billing, not
          what you paid. If you pay a subscription, the app shows your plan&apos;s
          flat fee next to that number so you can see the multiplier. The note
          sits next to every total and cannot be hidden.
          <br />
          所有金额都是 API 等价估算：token 数 × 公开 API 价格，也就是同样的工作量按按量计费要花多少钱，不是你实际付的钱。如果你用的是订阅，App 会把订阅的固定月费放在这个数字旁边，让你看到倍数。这个说明出现在每个总额旁边，且不能隐藏。
        </p>
      </section>

      <section aria-labelledby="screenshots" className="mt-12 space-y-5">
        <h2
          id="screenshots"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          Screenshots · 截图
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Kanjo for Mac, with its bundled sample data. The iPhone app shows the
          same numbers.
          <br />
          Mac 版截图，使用内置示例数据。iPhone 版展示同样的数据。
        </p>
        <ul className="grid gap-4 sm:grid-cols-3">
          {SCREENSHOTS.map((shot) => (
            <li key={shot.src}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 640px) 300px, 90vw"
                className="h-auto w-full rounded-2xl border border-border/60"
              />
            </li>
          ))}
        </ul>
        <Image
          src="/kanjo/screenshots/share.webp"
          alt="Kanjo share card: total cost, project mosaic, per-agent tokens and token totals"
          width={1280}
          height={856}
          sizes="(min-width: 960px) 960px, 100vw"
          className="h-auto w-full rounded-2xl border border-border/60"
        />
      </section>

      <section aria-labelledby="agents" className="mt-12 space-y-5">
        <h2
          id="agents"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          Supported agents · 支持的 AI 工具
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Kanjo for Mac reads the logs of 30 coding agents, including:
          <br />
          Mac 版可读取 30 种 AI 编程工具的日志，包括：
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Supported agents">
          {AGENTS.map((agent) => (
            <li
              key={agent}
              className="rounded-md border border-border/60 px-2 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {agent}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="get" className="mt-12 space-y-5">
        <h2 id="get" className="text-xl font-semibold tracking-tight sm:text-2xl">
          Get Kanjo · 获取 Kanjo
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border/60 p-4">
            <dt className="font-semibold">iPhone</dt>
            <dd className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                {APP_STORE_LIVE ? (
                  <ExternalLink href={APP_STORE_URL}>
                    App Store · App Store 下载
                  </ExternalLink>
                ) : (
                  "App Store · 即将上架"
                )}
              </p>
              <p>
                Needs a snapshot from Kanjo for Mac on a Mac signed in to the
                same Apple ID. iCloud sync is off by default in the Mac app;
                turn it on in Settings.
                <br />
                需要同一 Apple ID 下的 Mac 版 Kanjo 先同步一次快照。Mac 版的 iCloud 同步默认关闭，在设置里打开即可。
              </p>
            </dd>
          </div>

          <div className="rounded-lg border border-border/60 p-4">
            <dt className="font-semibold">Mac</dt>
            <dd className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>macOS 13 or later, one universal build, signed and notarized.</p>
              <p className="overflow-x-auto rounded-md border border-border/60 bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
                {BREW_COMMAND}
              </p>
              <p>
                Or the DMG from{" "}
                <ExternalLink href={RELEASES_URL}>Releases</ExternalLink>.
              </p>
            </dd>
          </div>

          <div className="rounded-lg border border-border/60 p-4">
            <dt className="font-semibold">Windows</dt>
            <dd className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Windows 10 or later, per-user installer with the CLI bundled,
                from{" "}
                <ExternalLink href={RELEASES_URL}>Releases</ExternalLink>.
              </p>
              <p>
                Windows 10 及以上，按用户安装、附带命令行工具，在 Releases 下载。
              </p>
            </dd>
          </div>

          <div className="rounded-lg border border-border/60 p-4">
            <dt className="font-semibold">CLI</dt>
            <dd className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Python 3.9+ and the standard library only.{" "}
                <code className="font-mono text-xs">kanjo usage</code> is an
                htop-style view of the same numbers, for a Linux server over
                SSH.
              </p>
              <p>
                只依赖 Python 3.9+ 标准库。
                <code className="font-mono text-xs">kanjo usage</code> 是同样数据的 htop 式终端界面，适合通过 SSH 在 Linux 服务器上查看。
              </p>
            </dd>
          </div>
        </dl>
      </section>

      <footer className="mt-12 space-y-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:text-sm">
        <p>
          <ExternalLink href={ISSUES_URL}>Support · 支持</ExternalLink>
          {" · "}
          <TextLink href="/kanjo/privacy">Privacy · 隐私政策</TextLink>
          {" · "}
          <TextLink href="/apps">All apps · 全部应用</TextLink>
          {" · "}
          <TextLink href="/">Résumé</TextLink>
        </p>
      </footer>
    </main>
  );
}
