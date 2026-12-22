import type { Metadata } from "next";
import "@/components/kanjo/kanjo.css";
import Footer from "@/components/kanjo/Footer";
import Navbar, { type NavLink } from "@/components/kanjo/Navbar";
import { getReleases } from "@/components/kanjo/releases";
import { CHANGELOG_PATH, KANJO_PATH, OG_IMAGE, RELEASES_URL } from "@/components/kanjo/site";

const title = "Kanjo Changelog";
const description =
  "Recent Kanjo releases, newest first: what changed in Kanjo for Mac, the CLI and the iPhone app, straight from GitHub. Some notes are in English only.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: CHANGELOG_PATH },
  openGraph: {
    type: "website",
    siteName: "Kanjo",
    url: CHANGELOG_PATH,
    title,
    description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Kanjo: how much AI money did each repo cost?" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE],
  },
};

const NAV_LINKS: NavLink[] = [
  { href: `${KANJO_PATH}#features`, label: "Features · 功能" },
  { href: `${KANJO_PATH}#how`, label: "How · 原理" },
  { href: `${KANJO_PATH}#privacy`, label: "Privacy · 隐私" },
  { href: `${KANJO_PATH}#screens`, label: "Screens · 截图" },
  { href: `${KANJO_PATH}#get`, label: "Get · 获取" },
];

export default async function KanjoChangelogPage() {
  const releases = await getReleases();

  return (
    <div className="kj-root">
      <a href="#main-content" className="kj-skip-link">
        Skip to content · 跳到正文
      </a>

      <Navbar
        links={NAV_LINKS}
        cta={{ href: KANJO_PATH, label: "Kanjo" }}
        themeLabel="Toggle theme · 切换主题"
        menuLabel="Menu · 菜单"
      />

      <main id="main-content">
        <section className="kj-wrap kj-section kj-hero">
          <p className="kj-kicker">Kanjo</p>
          <h1 className="kj-h1">
            Changelog
            <br />
            <span className="kj-h1-accent" lang="zh-CN">更新日志</span>
          </h1>
          <p className="kj-lead">
            Recent Kanjo releases, newest first, straight from GitHub Releases. Some notes are in English only.
          </p>
          <p className="kj-lead-zh" lang="zh-CN">近期的 Kanjo 版本，最新的在最上面，直接来自 GitHub Releases。部分说明只有英文。</p>
        </section>

        <section className="kj-wrap kj-section" aria-labelledby="releases-heading">
          <p className="kj-kicker">Releases</p>
          <h2 className="kj-h2" id="releases-heading">
            Releases · 版本记录
          </h2>

          {releases.length > 0 ? (
            <div className="kj-rows">
              {releases.map((release) => (
                <article className="kj-row" key={release.version}>
                  <div>
                    <h3 className="kj-row-head">{release.version}</h3>
                    <time className="kj-body" dateTime={release.date}>
                      {release.date}
                    </time>
                  </div>
                  <div className="kj-row-body">
                    {release.en.length > 0 ? (
                      <ul className="list-disc space-y-2 pl-5">
                        {release.en.map((note) => (
                          <li className="kj-body" key={note}>
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {release.zh.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5" lang="zh-CN">
                        {release.zh.map((note) => (
                          <li className="kj-body" key={note}>
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <p className="kj-body mt-4">
                      <a href={release.url} target="_blank" rel="noopener noreferrer" className="kj-link">
                        Release notes · 发布说明
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="kj-body mt-10 max-w-[62ch]">
              The releases could not be loaded right now. Read them on{" "}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                GitHub Releases
              </a>
              .
              <br />
              <span lang="zh-CN">版本记录暂时加载不出来，请到 GitHub Releases 查看。</span>
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
