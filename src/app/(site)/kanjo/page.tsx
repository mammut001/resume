import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "@/components/kanjo/kanjo.css";
import { OtherProjects, TopProject } from "@/components/kanjo/CostMap";
import Footer from "@/components/kanjo/Footer";
import HeroDownload from "@/components/kanjo/HeroDownload";
import { LanguageScript, T } from "@/components/kanjo/Language";
import Navbar, { type NavLink } from "@/components/kanjo/Navbar";
import Water from "@/components/kanjo/Water";
import { kanjoFont } from "@/components/kanjo/font";
import { getLatestVersion } from "@/components/kanjo/releases";
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  BREW_COMMAND,
  DOWNLOAD_MAC_PATH,
  DOWNLOAD_WINDOWS_ARM64_PATH,
  DOWNLOAD_WINDOWS_PATH,
  GITHUB_URL,
  KANJO_PATH,
  OG_IMAGE,
  PRIVACY_PATH,
  RELEASES_URL,
} from "@/components/kanjo/site";

const title = "Kanjo — AI coding cost per repo";
const description =
  "Kanjo reads the logs your AI coding agents keep on your Mac or PC and shows what each git repository cost, split by agent, model and day. For Mac, Windows, iPhone and the terminal. Free to download and open source.";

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
        url: OG_IMAGE,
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
    images: [OG_IMAGE],
  },
};

const SITE_ORIGIN = "https://cv.paytonpei.top";

const NAV_LINKS: NavLink[] = [
  { href: "#features", en: "Plans", zh: "额度" },
  { href: "#how", en: "How it works", zh: "原理" },
  { href: "#screens", en: "Screens", zh: "截图" },
  { href: "#privacy", en: "Privacy", zh: "隐私" },
  { href: "#get", en: "Get Kanjo", zh: "获取" },
];

// What is left in the plans of the bundled sample report.
const TANKS = [
  { plan: "Claude Max 5x", en: "5-hour window", zh: "5 小时额度", left: 87 },
  { plan: "Claude Max 5x", en: "Weekly", zh: "每周额度", left: 43 },
  { plan: "ChatGPT Plus", en: "Weekly", zh: "每周额度", left: 62 },
  { plan: "SuperGrok", en: "Weekly", zh: "每周额度", left: 58 },
];

// The two attribution rules of ATTRIBUTION.md: 80% or more of the files takes the session, otherwise it is split.
const SESSIONS = [
  {
    files: [{ repo: "meterkit", count: 9 }, { repo: "weather-cli", count: 1 }],
    result: [{ repo: "meterkit", cost: "$10.00" }],
    en: "80% or more in one repo: it takes the whole session.",
    zh: "某个仓库占到 80% 以上：整个会话都算它的。",
  },
  {
    files: [{ repo: "HabitGarden", count: 6 }, { repo: "meterkit", count: 4 }],
    result: [{ repo: "HabitGarden", cost: "$6.00" }, { repo: "meterkit", cost: "$4.00" }],
    en: "Otherwise the cost is split by file operations.",
    zh: "否则按文件操作次数拆分花费。",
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

const CLI_INSTALL = `git clone ${GITHUB_URL}.git
cd kanjo && ./install.sh
kanjo usage`;

function Shot({
  name,
  alt,
  width,
  height,
  sizes,
  className = "",
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
}) {
  const src = `/kanjo/screenshots/${name}.webp`;
  return (
    <a href={src} className={`kj-shot ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />
    </a>
  );
}

const PANEL_SIZES = "(min-width: 1024px) 290px, 45vw";
const WIDE_SIZES = "(min-width: 1024px) 590px, 92vw";

export default async function KanjoPage() {
  const latestVersion = await getLatestVersion();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kanjo",
    description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS 13 or later, Windows 10 or later, iOS",
    url: `${SITE_ORIGIN}${KANJO_PATH}`,
    image: `${SITE_ORIGIN}${OG_IMAGE}`,
    downloadUrl: RELEASES_URL,
    sameAs: [GITHUB_URL, APP_STORE_URL],
    license: `${GITHUB_URL}/blob/main/LICENSE`,
    ...(latestVersion ? { softwareVersion: latestVersion } : {}),
    author: { "@type": "Person", name: "Payton Pei", url: SITE_ORIGIN },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className={`kj-root ${kanjoFont.variable}`}>
      <LanguageScript />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main-content" className="kj-skip-link">
        <T en="Skip to content" zh="跳到正文" />
      </a>

      <Navbar
        links={NAV_LINKS}
        cta={{ href: "#get", en: "Download", zh: "下载" }}
        themeLabel="Toggle theme · 切换主题"
        menuLabel="Menu · 菜单"
      />

      <main id="main-content">
        <section className="kj-wrap kj-hero" id="top">
          <div className="kj-hero-copy">
            <h1 className="kj-h1">
              <T en="What did each repo cost?" zh="每个仓库，花了多少钱？" />
            </h1>
            <p className="kj-lead">
              <T
                en="Kanjo reads the logs that 30+ coding agents, Claude Code and Codex among them, leave on your computer, and puts a price on every git repository."
                zh="Kanjo 读取 Claude Code、Codex 等 30 多种 AI 编程工具留在你电脑上的日志，算出每个 git 仓库花了多少钱。"
              />
            </p>
            <HeroDownload latestVersion={latestVersion} />
          </div>
          <TopProject />
          <OtherProjects />
          <p className="kj-hero-note">
            <T
              en="A bigger tile cost more. Kanjo's sample data: $275.99 across 8 projects, at public API prices."
              zh="方块越大，花得越多。图中是 Kanjo 自带的示例数据：8 个项目共 $275.99，按公开 API 价格计算。"
            />
          </p>
        </section>

        <section className="kj-wrap kj-section" id="features" aria-labelledby="features-heading">
          <div className="kj-plans-head">
            <h2 className="kj-h2" id="features-heading">
              <T en="How much of the plan is left?" zh="订阅额度还剩多少？" />
            </h2>
            <p className="kj-lead">
              <T
                en="Kanjo shows your 5-hour and weekly windows and when each one resets, so you know before you start a long job."
                zh="Kanjo 显示 5 小时和每周额度，以及各自什么时候重置，开始长任务之前先看一眼。"
              />
            </p>
          </div>

          <ul className="kj-tanks">
            {TANKS.map((tank) => (
              <li className="kj-tank" key={`${tank.plan} ${tank.en}`}>
                <Water level={tank.left / 100} amplitude={1.6} />
                <span className="kj-tank-plan">{tank.plan}</span>
                <span className="kj-tank-window">
                  <T en={tank.en} zh={tank.zh} />
                </span>
                <span className="kj-tank-left">
                  {tank.left}
                  <small>%</small>
                </span>
                <span className="kj-tank-window">
                  <T en="left" zh="剩余" />
                </span>
              </li>
            ))}
          </ul>
          <p className="kj-note">
            <T
              en="An illustration with sample data. Today's apps draw the same windows as bars."
              zh="示意图，使用示例数据。目前的 App 用进度条显示同样的额度。"
            />
          </p>

          <div className="kj-value" id="numbers">
            <div className="kj-value-card">
              <p className="kj-value-plan">Claude Max 5x</p>
              <dl>
                <div>
                  <dt>
                    <T en="You pay a month" zh="你付的月费" />
                  </dt>
                  <dd>$100</dd>
                </div>
                <div>
                  <dt>
                    <T en="Same work on the API" zh="同样的用量走 API" />
                  </dt>
                  <dd>$112.92</dd>
                </div>
                <div>
                  <dt>
                    <T en="Value" zh="倍数" />
                  </dt>
                  <dd>1.1×</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="kj-h3">
                <T en="These dollars are not your bill" zh="这些金额不是你的账单" />
              </h3>
              <p className="kj-body">
                <T
                  en="Every amount is an estimate: tokens × public API price, or what the same work would have cost pay-as-you-go. If you pay for a subscription, Kanjo puts its flat fee next to that number and shows the multiplier."
                  zh="所有金额都是估算：token 数 × 公开 API 价格，也就是同样的工作按量计费要花多少钱。如果你用的是订阅，Kanjo 会把固定月费放在旁边，并算出倍数。"
                />
              </p>
            </div>
          </div>
        </section>

        <section className="kj-wrap kj-section kj-how" id="how" aria-labelledby="how-heading">
          <div>
            <h2 className="kj-h2" id="how-heading">
              <T en="A session belongs to the files it touched" zh={<>会话动过谁的文件，<wbr />就算谁的</>} />
            </h2>
            <p className="kj-lead">
              <T
                en="Not to the folder you started it in. Kanjo counts the files an agent read, wrote or ran commands on, and charges the repos they live in."
                zh="而不是看你在哪个目录启动。Kanjo 数一数 AI 读过、写过、用命令操作过哪些文件，把花费记到这些文件所在的仓库。"
              />
            </p>
            <p className="kj-body">
              <T
                en="A project is identified by its git remote, so worktrees and clones count as one. Whatever can't be placed goes under Not in any project, and the total always adds up."
                zh="项目以 git remote 识别，worktree 和多份克隆算同一个项目。归不进去的花费放在「不属于任何项目」里，总数始终对得上。"
              />
            </p>
          </div>

          <ul className="kj-sessions">
            {SESSIONS.map((session) => (
              <li key={session.en}>
                <p className="kj-session-title">
                  <T en="A $10.00 session, 10 file operations" zh="一个 $10.00 的会话，10 次文件操作" />
                </p>
                <div className="kj-dots" aria-hidden="true">
                  {session.files.flatMap((file, side) =>
                    Array.from({ length: file.count }, (_, dot) => <i key={`${file.repo}${dot}`} data-side={side} />),
                  )}
                </div>
                <p className="kj-session-files">
                  {session.files.map((file, side) => (
                    <span key={file.repo} data-side={side}>
                      {file.repo} × {file.count}
                    </span>
                  ))}
                </p>
                <p className="kj-session-result">
                  {session.result.map((line) => (
                    <span key={line.repo}>
                      {line.repo} <b>{line.cost}</b>
                    </span>
                  ))}
                </p>
                <p className="kj-body">
                  <T en={session.en} zh={session.zh} />
                </p>
              </li>
            ))}
          </ul>

          <div className="kj-agents" id="agents">
            <p className="kj-agents-count">31</p>
            <div>
              <h3 className="kj-h3">
                <T en="coding agents, read from their own logs" zh="种 AI 编程工具，直接读它们自己的日志" />
              </h3>
              <p className="kj-body">
                <T en={`Kanjo for Mac reads ${AGENTS.join(", ")} and more.`} zh={`Mac 版可读取 ${AGENTS.join("、")} 等。`} />{" "}
                <a
                  href={`${GITHUB_URL}#supported-agents`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kj-link"
                >
                  <T en="Full list" zh="完整列表" />
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="kj-wrap kj-section kj-screens" id="screens" aria-labelledby="screens-heading">
          <div className="kj-screens-copy">
            <h2 className="kj-h2" id="screens-heading">
              <T en="One click from the menu bar" zh={<>在菜单栏<wbr />点一下就能看</>} />
            </h2>
            <p className="kj-lead">
              <T
                en="Open a repo to see its tokens by type, agent, model, day and branch. Copy the share card when you want to show someone."
                zh="点开一个仓库，看它按类型、工具、模型、日期和分支拆分的 token。想给别人看，就复制一张分享图。"
              />
            </p>
            <Shot
              name="share"
              alt="Kanjo share card: total cost, project mosaic, per-agent tokens and token totals"
              width={1280}
              height={856}
              sizes={WIDE_SIZES}
            />
          </div>
          <Shot
            name="overview-dark"
            alt="Kanjo for Mac overview: total cost, a treemap of repositories by cost and the project list"
            width={720}
            height={1620}
            sizes={PANEL_SIZES}
          />
          <Shot
            name="detail-light"
            alt="Kanjo for Mac project detail: tokens by type, agent and model"
            width={720}
            height={1680}
            sizes={PANEL_SIZES}
          />

          <Shot
            name="windows-overview-dark"
            alt="Kanjo for Windows overview: total cost, treemap and project list"
            width={720}
            height={1538}
            sizes={PANEL_SIZES}
          />
          <Shot
            name="windows-agents-dark"
            alt="Kanjo for Windows agents view: tokens, cost, value multiplier and quota windows"
            width={720}
            height={1472}
            sizes={PANEL_SIZES}
          />
          <div className="kj-screens-copy">
            <h3 className="kj-h2">
              <T en="Same pages in the Windows tray" zh={<>Windows 托盘里<wbr />也一样</>} />
            </h3>
            <p className="kj-lead">
              <T
                en="Both apps also find the disk space that agent logs, caches and merged worktrees take up. Cleaning up never erases your cost history."
                zh="两个版本都能找出 AI 工具的日志、缓存和已合并 worktree 占了多少磁盘。清理之后，花费历史还在。"
              />
            </p>
            <Shot
              name="disk-light"
              alt="Kanjo for Mac disk page: how much space each agent's logs and caches take"
              width={720}
              height={1608}
              sizes={WIDE_SIZES}
              className="kj-shot-crop"
            />
          </div>
          <p className="kj-note">
            <T
              en="Kanjo for Mac and Windows with the bundled sample data. Select a screenshot to open it full size."
              zh="Mac 版与 Windows 版截图，使用内置示例数据。点截图可看原图。"
            />
          </p>
        </section>

        <section className="kj-wrap kj-section" id="privacy" aria-labelledby="privacy-heading">
          <div className="kj-privacy">
            <h2 className="kj-h2" id="privacy-heading">
              <T en="Your logs stay on your computer" zh={<>日志只留在<wbr />你的电脑上</>} />
            </h2>
            <div>
              <p className="kj-privacy-lead">
                <T
                  en="No account, no server operated by me, no analytics, no advertising, no tracking across apps or websites."
                  zh="没有账号，开发者不运营任何服务器，没有统计分析，没有广告，也不跨 App 或网站追踪。"
                />
              </p>
              <p className="kj-body">
                <T
                  en="Kanjo works from token counts, file paths and timestamps. It does not store conversations, only a short title per session (the tool's own title or the start of the first message, up to about 80 characters). Titles are kept on the Mac and never go into the iCloud snapshot."
                  zh="Kanjo 根据 token 数、文件路径和时间戳计算。它不保存对话，只为每个会话保存一个短标题（工具自带标题或第一条消息开头，约 80 个字符以内）。标题只存在 Mac 本机，不会进入 iCloud 快照。"
                />
              </p>
              <details className="kj-details">
                <summary>
                  <T en="What goes to iCloud for the iPhone app" zh="给 iPhone 版用的 iCloud 快照里有什么" />
                </summary>
                <p className="kj-body">
                  <T
                    en="Sync is off by default. When it is on, the Mac app writes a snapshot to your own iCloud (the CloudKit private database and iCloud key-value storage), which I cannot access. It holds the Mac's computer name, cost, token, session and daily totals, per-session summaries (tool, start and end time, cost, tokens and models), response-speed stats, project, tool and model names (project names can be hidden in the Mac app), subscription plan and price, quota windows and provider balances. No conversation text, session titles, project file paths or account emails. A local model appears under the name its server reports, which can be a file path."
                    zh="同步默认关闭。打开后，Mac 版把快照写进你自己的 iCloud（CloudKit 私有数据库和 iCloud 键值存储），开发者无法访问。它包含 Mac 的电脑名称，费用、token、会话和每日合计，单次会话摘要（工具、起止时间、费用、token 和模型），响应速度统计，项目、工具和模型名称（可在 Mac 版隐藏项目名），订阅方案与价格，额度窗口，以及服务商余额。不含对话内容、会话标题、项目文件路径或账号邮箱。本地模型会显示它的服务器上报的名称，这个名称可能是文件路径。"
                  />
                </p>
              </details>
              <details className="kj-details">
                <summary>
                  <T en="How quota lookups use your sign-ins" zh="查询额度时怎么使用你的登录凭据" />
                </summary>
                <p className="kj-body">
                  <T
                    en="Quota lookups are optional. Kanjo reads the credentials those tools keep on your Mac when needed, holds them in memory and sends them only to that provider. Setting no_network = true turns all lookups off. If you use the Antigravity CLI, Kanjo automatically keeps a copy of its sign-in in the macOS Keychain, so you can switch accounts."
                    zh="额度查询是可选的。Kanjo 按需读取这些工具保存在你 Mac 上的凭据，仅保留在内存中，并只发给对应的服务商。设置 no_network = true 可全部关闭。如果你使用 Antigravity CLI，Kanjo 会自动在 macOS 钥匙串里保存一份它的登录凭据，方便你切换账号。"
                  />
                </p>
              </details>
              <p className="kj-body">
                <Link href={PRIVACY_PATH} className="kj-link">
                  <T en="Read the privacy policy" zh="阅读隐私政策" />
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="kj-wrap kj-section" id="get" aria-labelledby="get-heading">
          <h2 className="kj-h2" id="get-heading">
            <T en="Get Kanjo" zh="获取 Kanjo" />
          </h2>
          <p className="kj-lead">
            <T
              en="Free and open source under the MIT license."
              zh="免费开源（MIT 协议）。"
            />
          </p>

          <div className="kj-get">
            <div className="kj-card kj-get-mac">
              <h3 className="kj-h3">Mac</h3>
              <p className="kj-body">
                <T
                  en="macOS 13 or later, Apple silicon and Intel. Signed and notarized, with updates inside the app. Needs Python 3.9 or later, which comes with Apple's free Command Line Tools; the app tells you if it is missing."
                  zh="macOS 13 及以上，Apple 芯片和 Intel 通用。已签名公证，可在应用内更新。需要 Python 3.9 或更高版本，Apple 免费的 Command Line Tools 已包含，缺失时 App 会提示你。"
                />
              </p>
              <a href={DOWNLOAD_MAC_PATH} className="kj-btn-primary">
                {latestVersion ? (
                  <T en={`Download ${latestVersion} for Mac`} zh={`下载 Mac 版 ${latestVersion}`} />
                ) : (
                  <T en="Download for Mac" zh="下载 Mac 版" />
                )}
              </a>
              <p className="kj-body">
                <T en="Or with Homebrew:" zh="或者用 Homebrew：" />
              </p>
              <pre className="kj-code" tabIndex={0}>
                {BREW_COMMAND}
              </pre>
            </div>

            <div className="kj-card kj-get-windows">
              <h3 className="kj-h3">Windows</h3>
              <p className="kj-body">
                <T
                  en="Windows 10 or later. Installs per user, with the CLI and auto-updater bundled. The installer is unsigned, so SmartScreen may warn. It can't sync to iPhone yet."
                  zh="Windows 10 及以上。按用户安装，附带命令行工具与自动更新。安装包没有签名，SmartScreen 可能会提醒。暂时不能同步到 iPhone。"
                />
              </p>
              <a href={DOWNLOAD_WINDOWS_PATH} className="kj-btn-primary">
                <T en="Download for Windows" zh="下载 Windows 版" />
              </a>
              <p className="kj-body">
                <a href={DOWNLOAD_WINDOWS_ARM64_PATH} className="kj-link">
                  <T en="Arm64 installer" zh="Arm64 安装包" />
                </a>
              </p>
            </div>

            <div className="kj-card kj-get-iphone">
              <h3 className="kj-h3">iPhone</h3>
              <p className="kj-body">
                <T
                  en="A read-only companion for Kanjo for Mac. Sign in to the same Apple ID on both and turn on iCloud sync on the Mac, in Settings → Sync. Without a Mac, tap Preview Sample Data to look around."
                  zh="Mac 版 Kanjo 的只读配套 App。两台设备登录同一 Apple ID，再到 Mac 的「设置 → 同步」打开 iCloud 同步。还没有 Mac 数据时，点「预览示例数据」可以先看看。"
                />
              </p>
              <p className="kj-body">
                <T
                  en="Free to download. Kanjo Pro is a one-time US$0.99 purchase (price may vary by region) that unlocks Home and Lock Screen widgets, widget order, the share image, and time ranges other than today and all time."
                  zh="免费下载。Kanjo Pro 为一次性买断，售价 US$0.99（各地区价格可能不同），解锁主屏和锁屏小组件、小组件排序、分享图片，以及今天和全部时间以外的时间范围。"
                />
              </p>
              {APP_STORE_LIVE ? (
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="kj-btn-primary">
                  <T en="Get it on the App Store" zh="到 App Store 下载" />
                </a>
              ) : (
                <p className="kj-body">
                  <T en="Coming to the App Store" zh="App Store 即将上架" />
                </p>
              )}
            </div>

            <div className="kj-card kj-get-cli">
              <h3 className="kj-h3">
                <T en="Terminal" zh="终端" />
              </h3>
              <p className="kj-body">
                <T
                  en="An htop-style view of the same numbers, for a Linux server over SSH. Python 3.9+ and the standard library only."
                  zh="同样数据的 htop 式终端界面，适合通过 SSH 在 Linux 服务器上查看。只依赖 Python 3.9+ 标准库。"
                />
              </p>
              <pre className="kj-code" tabIndex={0}>
                {CLI_INSTALL}
              </pre>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
