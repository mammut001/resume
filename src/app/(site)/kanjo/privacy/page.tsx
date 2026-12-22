import type { Metadata } from "next";
import { AppDocPage, ExternalLink, List, MailLink, Section } from "@/components/app-docs";
import { RESUME_DATA } from "@/data/resume-data";

const EFFECTIVE_DATE = "2026-12-22";

export const metadata: Metadata = {
  title: "Kanjo Privacy Policy",
  description:
    "Privacy policy for Kanjo for iPhone and Kanjo for Mac: no account, no server, no data collection.",
  alternates: {
    canonical: "/kanjo/privacy",
  },
  openGraph: {
    type: "website",
    siteName: "Kanjo",
    url: "/kanjo/privacy",
    title: "Kanjo Privacy Policy",
    description:
      "Privacy policy for Kanjo for iPhone and Kanjo for Mac: no account, no server, no data collection.",
    images: [RESUME_DATA.avatarUrl],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanjo Privacy Policy",
    description:
      "Privacy policy for Kanjo for iPhone and Kanjo for Mac: no account, no server, no data collection.",
    images: [RESUME_DATA.avatarUrl],
  },
};

export default function KanjoPrivacyPage() {
  const email = RESUME_DATA.contact.email;
  const issues = (
    <ExternalLink href="https://github.com/mammut001/kanjo/issues">
      github.com/mammut001/kanjo
    </ExternalLink>
  );

  return (
    <AppDocPage
      date={EFFECTIVE_DATE}
      title="Kanjo Privacy Policy"
      intro="Kanjo for iPhone and Kanjo for Mac do not collect any data. There is no account, no server operated by the developer, no analytics and no advertising."
      zhTitle="Kanjo 隐私政策（中文）"
      zhIntro="Kanjo iPhone 版和 Mac 版不收集任何数据：没有账号，开发者不运营任何服务器，没有统计分析，也没有广告。"
      zhChildren={
        <>
          <Section title="iPhone 版">
            <List
              items={[
                "App 从你自己的 iCloud 读取用量快照，存放在 CloudKit 私有数据库和 iCloud 键值存储中。快照由登录同一 Apple ID 的 Mac 上的 Kanjo 写入，开发者无法访问。",
                "快照包含：Mac 的电脑名称；费用、token 数、会话数合计；每日合计；每个会话的工具、起止时间、费用、token 和模型；响应速度统计；项目、工具和模型的名称（可在 Mac 版中隐藏项目名）；订阅方案与价格；额度窗口；服务商余额。不含对话内容、会话标题、项目文件路径或账号邮箱。本地模型会显示它的服务器上报的名称，这个名称可能是文件路径。",
                "存放在 iCloud 中的数据由 Apple 按其隐私政策处理。语言等设置只保存在你的设备上。",
                "可选的一次性买断内购 Kanjo Pro 由 Apple 处理付款，开发者不会看到你的付款信息。",
                "App 不含任何统计、崩溃上报或广告 SDK，也不会跨 App 或网站追踪你。",
              ]}
            />
          </Section>

          <Section title="Mac 版">
            <List
              items={[
                "Kanjo 读取 AI 编程工具（如 Claude Code、Codex CLI、Antigravity）保存在你 Mac 上的日志，根据 token 数、文件路径和时间戳计算用量。它不保存对话，只在 Mac 本机为每个会话保存一个短标题：工具自带标题或第一条消息开头，约 80 个字符以内。标题不会进入 iCloud 快照。",
                "为了显示订阅额度，Kanjo 会在需要时读取这些工具保存在你 Mac 上的登录凭据，直接向对应的服务商（如 Anthropic、OpenAI、xAI）查询用量。凭据只保留在内存中，只发送给对应的服务商。额度查询可以在配置中设置 no_network = true 或使用环境变量 KANJO_NO_NETWORK=1 关闭。如果你使用 Antigravity CLI，Kanjo 会自动在 macOS 钥匙串里保存一份它的登录凭据，方便你切换账号。",
                "iCloud 同步是可选功能，默认关闭。开启后，Kanjo 会把用量快照上传到你自己的 iCloud（CloudKit 私有数据库和 iCloud 键值存储），供 iPhone 版读取；你可以选择把项目名替换为通用名称。",
                "发布到网站是可选功能，默认关闭。开启后，Kanjo 会用你自己的 git 凭据，把汇总数据（按月、周、服务商、工具和模型的合计，不含项目名和路径）提交到你指定的 git 仓库。",
                "「家庭用量」是可选功能，默认关闭。开启后，Kanjo 会把成员名称、设备名称、设备标识（哈希值，不含原始机器 ID 和用户名）、操作系统、时区、订阅套餐、额度窗口和用量合计发送到你填写的家庭服务器。家庭令牌保存在 macOS 钥匙串里。",
              ]}
            />
          </Section>

          <Section title="联系方式">
            <p>
              对本政策有疑问，请发邮件至 <MailLink email={email} />
              ，或在 {issues} 提交 issue。
            </p>
          </Section>
        </>
      }
    >
      <Section title="Kanjo for iPhone">
        <List
          items={[
            "The app reads a usage snapshot stored in your own iCloud: the CloudKit private database and iCloud key-value storage. That snapshot is written by Kanjo for Mac on a Mac signed in to the same Apple ID. The developer cannot access it.",
            "The snapshot holds: the Mac's computer name; cost, token and session totals; daily totals; each session's tool, start and end time, cost, tokens and models; response-speed stats; names of projects, tools and models (project names can be hidden in the Mac app); subscription plan and price; quota windows; and provider balances. It contains no conversation text, no session titles, no project file paths and no account emails. A local model appears under the name its server reports, which can be a file path.",
            "Data stored in iCloud is handled by Apple under Apple's privacy policy. Settings such as your language choice are stored only on your device.",
            "The optional one-time Kanjo Pro purchase is handled by Apple. The developer never sees your payment details.",
            "The app contains no analytics, crash reporting or advertising SDKs, and does not track you across apps or websites.",
          ]}
        />
      </Section>

      <Section title="Kanjo for Mac">
        <List
          items={[
            "Kanjo reads the log files that AI coding tools (such as Claude Code, Codex CLI and Antigravity) keep on your Mac, and computes usage from token counts, file paths and timestamps. It does not store conversations, but it keeps a short title per session on the Mac: the tool's own title or the start of the first message, up to about 80 characters. Titles are never in the iCloud snapshot.",
            "To show subscription quotas, Kanjo reads the sign-in credentials those tools keep on your Mac when needed and requests your usage directly from that provider (for example Anthropic, OpenAI or xAI). Credentials are held in memory and sent only to that provider. Quota lookups can be turned off with no_network = true in the configuration or the KANJO_NO_NETWORK=1 environment variable. If you use the Antigravity CLI, Kanjo automatically keeps a copy of its sign-in in the macOS Keychain, so you can switch accounts.",
            "iCloud sync is optional and off by default. When you turn it on, Kanjo uploads a usage snapshot to your own iCloud (the CloudKit private database and iCloud key-value storage) so Kanjo for iPhone can read it. You can choose to replace project names with generic labels.",
            "Publishing to a website is optional and off by default. When you turn it on, Kanjo commits an aggregate summary (totals by month, week, provider, tool and model, with no project names or paths) to a git repository that you choose, using your own git credentials.",
            "Family usage is optional and off by default. When it is on, Kanjo sends the member label, device name, a device ID (a hash, not the raw machine ID or user name), operating system, time zone, plans, quota windows and usage totals to the family server you enter. The family token is kept in the macOS Keychain.",
          ]}
        />
      </Section>

      <Section title="Children">
        <p>
          Kanjo is a developer tool and is not directed to children. It does not
          knowingly collect information from anyone, including children.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If this policy changes, the new version will be posted on this page with
          a new effective date.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy: <MailLink email={email} />, or open an
          issue at {issues}.
        </p>
      </Section>
    </AppDocPage>
  );
}
