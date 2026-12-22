import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "@/components/kanjo/kanjo.css";
import Footer from "@/components/kanjo/Footer";
import HeroDownload from "@/components/kanjo/HeroDownload";
import Navbar, { type NavLink } from "@/components/kanjo/Navbar";
import { getLatestVersion } from "@/components/kanjo/releases";
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  BREW_COMMAND,
  DOWNLOAD_MAC_PATH,
  DOWNLOAD_WINDOWS_ARM64_PATH,
  DOWNLOAD_WINDOWS_PATH,
  ISSUES_URL,
  KANJO_PATH,
  PRIVACY_PATH,
  RELEASES_URL,
} from "@/components/kanjo/site";

const title = "Kanjo — AI coding cost per repo";
const description =
  "Kanjo for iPhone shows what your AI coding agents cost per git repository: total cost, tokens and sessions, split by project, agent and model. Free to download and open source, synced through your own iCloud.";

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

const NAV_LINKS: NavLink[] = [
  { href: "#features", label: "Features · 功能" },
  { href: "#how", label: "How · 原理" },
  { href: "#privacy", label: "Privacy · 隐私" },
  { href: "#screens", label: "Screens · 截图" },
  { href: "#get", label: "Get · 获取" },
];

const FEATURES: { name: Bilingual; body: Bilingual }[] = [
  {
    name: { en: "Overview", zh: "总览" },
    body: {
      en: "Total cost and tokens. Today and all time are free; 7 days, 30 days and other ranges come with Kanjo Pro.",
      zh: "总花费和 token。今天和全部时间免费；7 天、30 天及其他时间范围包含在 Kanjo Pro 中。",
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
      en: "Kanjo for Mac reads the logs your coding agents already keep on your Mac and computes usage from token counts, file paths and timestamps. It does not store conversations, only a short title per session on the Mac (the tool's own title or the start of the first message, up to about 80 characters). Titles never go into the iCloud snapshot.",
      zh: "Mac 版 Kanjo 读取 AI 编程工具已保存在你 Mac 上的日志，根据 token 数、文件路径和时间戳计算用量。它不保存对话，只在 Mac 本机为每个会话保存一个短标题（工具自带标题或第一条消息开头，约 80 个字符以内）。标题不会进入 iCloud 快照。",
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
    en: "The snapshot lives in your own iCloud (the CloudKit private database and iCloud key-value storage), which I cannot access. It holds the Mac's computer name, cost, token, session and daily totals, per-session summaries (tool, start and end time, cost, tokens and models), response-speed stats, project, tool and model names (project names can be hidden in the Mac app), subscription plan and price, quota windows and provider balances. No conversation text, session titles, project file paths or account emails. A local model appears under the name its server reports, which can be a file path.",
    zh: "快照存在你自己的 iCloud（CloudKit 私有数据库和 iCloud 键值存储）里，开发者无法访问。它包含 Mac 的电脑名称，费用、token、会话和每日合计，单次会话摘要（工具、起止时间、费用、token 和模型），响应速度统计，项目、工具和模型名称（可在 Mac 版隐藏项目名），订阅方案与价格，额度窗口，以及服务商余额。不含对话内容、会话标题、项目文件路径或账号邮箱。本地模型会显示它的服务器上报的名称，这个名称可能是文件路径。",
  },
  {
    en: "Quota lookups are optional: Kanjo reads the credentials those tools keep on your Mac when needed, holds them in memory and sends them only to that provider. Setting no_network = true turns all lookups off. If you use the Antigravity CLI, Kanjo automatically keeps a copy of its sign-in in the macOS Keychain, so you can switch accounts.",
    zh: "额度查询是可选的：Kanjo 按需读取这些工具保存在你 Mac 上的凭据，仅保留在内存中，并只发给对应的服务商。设置 no_network = true 可全部关闭。如果你使用 Antigravity CLI，Kanjo 会自动在 macOS 钥匙串里保存一份它的登录凭据，方便你切换账号。",
  },
];

const AGENTS = [
  "Claude Code",
  "Codex CLI",
  "Antigravity",
  "Grok CLI",
  "Qwen Code",
  "OpenCode",
  "Copilot CLI",
  "Command Code",
  "MiniMax",
  "Kimi Code",
  "Qoder CLI",
  "CodeBuddy",
  "Trae",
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
    alt: "Kanjo overview: total cost, a treemap of repositories by cost and the project list",
    width: 720,
    height: 1620,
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
    height: 1680,
  },
  {
    src: "/kanjo/screenshots/quota-hover-claude.webp",
    alt: "Quota card on hover: 5-hour and weekly windows for a Claude plan",
    width: 720,
    height: 1620,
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

const WINDOWS_SCREENSHOTS: {
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [
  {
    src: "/kanjo/screenshots/windows-overview-dark.webp",
    alt: "Kanjo for Windows overview: total cost, treemap and project list",
    width: 720,
    height: 1538,
  },
  {
    src: "/kanjo/screenshots/windows-agents-dark.webp",
    alt: "Kanjo for Windows agents view: tokens, cost, value multiplier and quota windows",
    width: 720,
    height: 1472,
  },
  {
    src: "/kanjo/screenshots/windows-project-dark.webp",
    alt: "Kanjo for Windows project detail: tokens by type, agent and subscription share",
    width: 720,
    height: 1555,
  },
];

export default async function KanjoPage() {
  const latestVersion = await getLatestVersion();

  return (
    <div className="kj-root">
      <a href="#main-content" className="kj-skip-link">
        Skip to content · 跳到正文
      </a>

      <Navbar
        links={NAV_LINKS}
        cta={{ href: "#get", label: "Download · 下载" }}
        themeLabel="Toggle theme · 切换主题"
        menuLabel="Menu · 菜单"
      />

      <main id="main-content">
        <section className="kj-wrap kj-section kj-hero" id="top">
          <p className="kj-kicker">iPhone · macOS · Windows · CLI</p>
          <h1 className="kj-h1">
            How much did your AI coding agents cost, per project?
            <br />
            <span className="kj-h1-accent" lang="zh-CN">你的 AI 编程助手，每个项目花了多少钱？</span>
          </h1>
          <p className="kj-lead">
            Kanjo for iPhone shows the numbers Kanjo for Mac works out from your local agent logs: total cost, tokens,
            sessions, and the split by project, agent and model.
          </p>
          <p className="kj-lead-zh" lang="zh-CN">
            Kanjo iPhone 版展示 Mac 版 Kanjo 根据本机 AI 编程工具日志算出的结果：总花费、token、会话数，以及按项目、按工具、按模型的拆分。
          </p>

          <HeroDownload latestVersion={latestVersion} />

          <ul className="kj-meta">
            <li>Free and open source (MIT)</li>
            <li lang="zh-CN">免费开源（MIT）</li>
            <li>Optional one-time purchase on iPhone (Kanjo Pro)</li>
            <li lang="zh-CN">iPhone 版含一项可选买断内购（Kanjo Pro）</li>
            <li lang="zh-CN">iPhone 版是 Mac 版的只读配套 App</li>
          </ul>
        </section>

        <section className="kj-wrap kj-section" id="features" aria-labelledby="features-heading">
          <p className="kj-kicker">What the iPhone app shows</p>
          <h2 className="kj-h2" id="features-heading">
            What the iPhone app shows · iPhone 版展示什么
          </h2>
          <div className="kj-rows">
            {FEATURES.map((feature) => (
              <div className="kj-row" key={feature.name.en}>
                <div className="kj-row-head">
                  {feature.name.en} · {feature.name.zh}
                </div>
                <div className="kj-row-body">
                  <p className="kj-body">{feature.body.en}</p>
                  <p className="kj-body" lang="zh-CN">{feature.body.zh}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="kj-body mt-6 max-w-[62ch]">
            Home and Lock Screen widgets show the same numbers and are part of Kanjo Pro. With no snapshot in iCloud,
            tap Preview Sample Data to look around before connecting a Mac.
          </p>
          <p className="kj-body max-w-[62ch]" lang="zh-CN">
            主屏和锁屏小组件显示同样的数据，包含在 Kanjo Pro 中。iCloud 里还没有快照时，点「预览示例数据」，可以在连接 Mac 前先看看。
          </p>
        </section>

        <section className="kj-wrap kj-section" id="how" aria-labelledby="how-heading">
          <p className="kj-kicker">How it works</p>
          <h2 className="kj-h2" id="how-heading">
            How it works · 工作方式
          </h2>
          <div className="kj-rows">
            {STEPS.map((step, index) => (
              <div className="kj-row" key={step.name.en}>
                <div>
                  <div className="kj-row-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="kj-row-head">
                    {step.name.en} · {step.name.zh}
                  </div>
                </div>
                <div className="kj-row-body">
                  <p className="kj-body">{step.body.en}</p>
                  <p className="kj-body" lang="zh-CN">{step.body.zh}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="kj-wrap kj-section" id="privacy" aria-labelledby="privacy-heading">
          <p className="kj-kicker">Private by design</p>
          <h2 className="kj-h2" id="privacy-heading">
            Private by design · 隐私优先
          </h2>
          <ul className="kj-list">
            {PRIVACY.map((item) => (
              <li key={item.en}>
                <p className="kj-body">{item.en}</p>
                <p className="kj-body" lang="zh-CN">{item.zh}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px]">
            <Link href={PRIVACY_PATH} className="kj-link">
              Privacy Policy · 隐私政策
            </Link>
          </p>
        </section>

        <section className="kj-wrap kj-section" id="numbers" aria-labelledby="numbers-heading">
          <p className="kj-kicker">What the numbers mean</p>
          <h2 className="kj-h2" id="numbers-heading">
            What the numbers mean · 数字代表什么
          </h2>
          <p className="kj-lead text-[15px]">
            Every amount is an API-equivalent estimate: tokens × public API price. It is what the same work would have
            cost on pay-as-you-go billing, not what you paid. If you pay a subscription, the app shows your plan&apos;s
            flat fee next to that number so you can see the multiplier. The app explains this wherever it shows the
            overall cost.
          </p>
          <p className="kj-lead-zh text-[15px]" lang="zh-CN">
            所有金额都是 API 等价估算：token 数 × 公开 API 价格，也就是同样的工作量按按量计费要花多少钱，不是你实际付的钱。如果你用的是订阅，App 会把订阅的固定月费放在这个数字旁边，让你看到倍数。App 在显示总花费的地方都会给出这个说明。
          </p>
        </section>

        <section className="kj-wrap kj-section" id="screens" aria-labelledby="screens-heading">
          <p className="kj-kicker">Screenshots</p>
          <h2 className="kj-h2" id="screens-heading">
            Screenshots · 截图
          </h2>
          <p className="kj-lead text-[15px]">
            Kanjo for Mac and Windows, with bundled sample data. The iPhone app shows the same numbers.
          </p>
          <p className="kj-lead-zh text-[15px]" lang="zh-CN">Mac 版与 Windows 版截图，使用内置示例数据。iPhone 版展示同样的数据。</p>
          <div className="kj-shots">
            {SCREENSHOTS.map((shot) => (
              <figure className="kj-figure" key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 768px) 340px, 45vw"
                  className="kj-shot"
                />
                <figcaption className="kj-caption">{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
          <h3 className="mt-10 text-base font-medium text-[var(--kj-ink)]">Kanjo for Windows · Windows 版</h3>
          <div className="kj-shots !mt-4">
            {WINDOWS_SCREENSHOTS.map((shot) => (
              <figure className="kj-figure" key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 768px) 340px, 45vw"
                  className="kj-shot"
                />
                <figcaption className="kj-caption">{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
          <figure className="kj-figure kj-wide">
            <Image
              src="/kanjo/screenshots/share.webp"
              alt="Kanjo share card: total cost, project mosaic, per-agent tokens and token totals"
              width={1280}
              height={856}
              sizes="(min-width: 1120px) 1072px, 100vw"
              className="kj-shot"
            />
            <figcaption className="kj-caption">
              Kanjo share card: total cost, project mosaic, per-agent tokens and token totals
            </figcaption>
          </figure>
        </section>

        <section className="kj-wrap kj-section" id="agents" aria-labelledby="agents-heading">
          <p className="kj-kicker">Supported agents</p>
          <h2 className="kj-h2" id="agents-heading">
            Supported agents · 支持的 AI 工具
          </h2>
          <p className="kj-lead text-[15px]">
            Kanjo for Mac reads the logs of 31 coding agents, including:
          </p>
          <p className="kj-lead-zh text-[15px]" lang="zh-CN">Mac 版可读取 31 种 AI 编程工具的日志，包括：</p>
          <ul className="kj-agents" aria-label="Supported agents">
            {AGENTS.map((agent) => (
              <li key={agent}>{agent}</li>
            ))}
          </ul>
        </section>

        <section className="kj-wrap kj-section" id="get" aria-labelledby="get-heading">
          <p className="kj-kicker">Get Kanjo</p>
          <h2 className="kj-h2" id="get-heading">
            Get Kanjo · 获取 Kanjo
          </h2>
          <div className="kj-rows">
            <div className="kj-row">
              <div className="kj-row-head">iPhone</div>
              <div className="kj-row-body">
                <p className="kj-body">
                  {APP_STORE_LIVE ? (
                    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                      App Store · App Store 下载
                    </a>
                  ) : (
                    "App Store · 即将上架"
                  )}
                </p>
                <p className="kj-body">
                  Free to download. Kanjo Pro is a one-time US$0.99 purchase (price may vary by region) that unlocks
                  Home and Lock Screen widgets, widget order, the share image, and the extra time ranges.
                </p>
                <p className="kj-body" lang="zh-CN">
                  免费下载。Kanjo Pro 为一次性买断，售价 US$0.99（各地区价格可能不同），解锁主屏和锁屏小组件、小组件排序、分享图片和其他时间范围。
                </p>
                <p className="kj-body">
                  Needs a snapshot from Kanjo for Mac on a Mac signed in to the same Apple ID. iCloud sync is off by
                  default in the Mac app; turn it on in Settings → Sync.
                </p>
                <p className="kj-body" lang="zh-CN">
                  需要同一 Apple ID 下的 Mac 版 Kanjo 先同步一次快照。Mac 版的 iCloud 同步默认关闭，在「设置 → 同步」里打开即可。
                </p>
              </div>
            </div>

            <div className="kj-row">
              <div className="kj-row-head">Mac</div>
              <div className="kj-row-body">
                <p className="kj-body">
                  macOS 13 or later, one universal build, Apple signed and notarized, with Sparkle in-app updates.
                </p>
                <p className="kj-body" lang="zh-CN">macOS 13 及以上，Apple 签名公证通用包，内置 Sparkle 应用内更新。</p>
                <p className="kj-body">
                  Requires Python 3.9 or later. Apple&apos;s free Command Line Tools include it, and the app tells you
                  if it is missing.
                </p>
                <p className="kj-body" lang="zh-CN">
                  需要 Python 3.9 或更高版本。Apple 免费的 Command Line Tools 已包含，缺失时 App 会提示你。
                </p>
                <p className="kj-body mt-2">
                  <a href={DOWNLOAD_MAC_PATH} className="kj-link">
                    {latestVersion
                      ? `Download for Mac (v${latestVersion}) · Mac 下载`
                      : "Download for Mac · Mac 下载"}
                  </a>
                </p>
                <p className="kj-code">{BREW_COMMAND}</p>
                <p className="kj-body">
                  Upgrade later with <code className="font-mono text-[13px]">brew upgrade --cask kanjo</code>, inside
                  the app via Sparkle, or grab all files from{" "}
                  <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                    Releases
                  </a>
                  {latestVersion ? ` (latest: v${latestVersion})` : null}.
                </p>
                <p className="kj-body" lang="zh-CN">
                  后续可通过 <code className="font-mono text-[13px]">brew upgrade --cask kanjo</code> 或应用内 Sparkle
                  更新，也可以在{" "}
                  <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                    Releases
                  </a>{" "}
                  查看全部文件{latestVersion ? `（当前最新版 v${latestVersion}）` : null}。
                </p>
              </div>
            </div>

            <div className="kj-row">
              <div className="kj-row-head">Windows</div>
              <div className="kj-row-body">
                <p className="kj-body">
                  Windows 10 or later, x64 and Arm64 per-user installers with the CLI and auto-updater bundled.
                </p>
                <p className="kj-body" lang="zh-CN">
                  Windows 10 及以上，提供 x64 与 Arm64 按用户安装包，附带命令行工具与自动更新。
                </p>
                <p className="kj-body mt-2">
                  <a href={DOWNLOAD_WINDOWS_PATH} className="kj-link">
                    Download for Windows (x64) · Windows 下载
                  </a>
                  {" · "}
                  <a href={DOWNLOAD_WINDOWS_ARM64_PATH} className="kj-link">
                    Arm64
                  </a>
                  {" · "}
                  <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                    Releases
                  </a>
                </p>
                <p className="kj-body mt-2">
                  Kanjo for Windows can&apos;t sync to iPhone yet. · Windows 版暂时不能同步到 iPhone。
                </p>
              </div>
            </div>

            <div className="kj-row">
              <div className="kj-row-head">CLI</div>
              <div className="kj-row-body">
                <p className="kj-body">
                  Python 3.9+ and the standard library only. <code className="font-mono text-[13px]">kanjo usage</code>{" "}
                  is an htop-style view of the same numbers, for a Linux server over SSH.
                </p>
                <p className="kj-body" lang="zh-CN">
                  只依赖 Python 3.9+ 标准库。
                  <code className="font-mono text-[13px]">kanjo usage</code> 是同样数据的 htop 式终端界面，适合通过 SSH 在 Linux 服务器上查看。
                </p>
              </div>
            </div>
          </div>

          <p className="kj-body mt-6 max-w-[62ch]">
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
              Support · 支持
            </a>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
