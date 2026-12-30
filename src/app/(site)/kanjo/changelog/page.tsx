import type { Metadata } from "next";
import "@/components/kanjo/kanjo.css";
import Footer from "@/components/kanjo/Footer";
import { LanguageScript, T } from "@/components/kanjo/Language";
import Navbar, { type NavLink } from "@/components/kanjo/Navbar";
import { kanjoFont } from "@/components/kanjo/font";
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
  { href: `${KANJO_PATH}#features`, en: "Plans", zh: "额度" },
  { href: `${KANJO_PATH}#how`, en: "How it works", zh: "原理" },
  { href: `${KANJO_PATH}#screens`, en: "Screens", zh: "截图" },
  { href: `${KANJO_PATH}#privacy`, en: "Privacy", zh: "隐私" },
  { href: `${KANJO_PATH}#get`, en: "Get Kanjo", zh: "获取" },
];

export default async function KanjoChangelogPage() {
  const releases = await getReleases();

  return (
    <div className={`kj-root ${kanjoFont.variable}`}>
      <LanguageScript />
      <a href="#main-content" className="kj-skip-link">
        <T en="Skip to content" zh="跳到正文" />
      </a>

      <Navbar
        links={NAV_LINKS}
        cta={{ href: `${KANJO_PATH}#get`, en: "Get Kanjo", zh: "获取 Kanjo" }}
        themeLabel="Toggle theme · 切换主题"
        menuLabel="Menu · 菜单"
      />

      <main id="main-content">
        <section className="kj-wrap kj-page-head">
          <h1 className="kj-h1">
            <T en="Changelog" zh="更新日志" />
          </h1>
          <p className="kj-lead">
            <T
              en="Recent Kanjo releases, newest first, straight from GitHub Releases. Some notes are in English only."
              zh="近期的 Kanjo 版本，最新的在最上面，直接来自 GitHub Releases。部分说明只有英文。"
            />
          </p>
        </section>

        <section className="kj-wrap kj-releases" aria-label="Releases">
          {releases.length > 0 ? (
            <div className="kj-rows">
              {releases.map((release) => (
                <article className="kj-row" key={release.version}>
                  <div>
                    <h2 className="kj-row-head">{release.version}</h2>
                    <time className="kj-body" dateTime={release.date}>
                      {release.date}
                    </time>
                  </div>
                  <div className="kj-row-body">
                    {/* Notes written in one language only are shown to everyone. */}
                    {release.en.length > 0 ? (
                      <ul className={release.zh.length > 0 ? "kj-notes kj-en" : "kj-notes"}>
                        {release.en.map((note) => (
                          <li className="kj-body" key={note}>
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {release.zh.length > 0 ? (
                      <ul className={release.en.length > 0 ? "kj-notes kj-zh" : "kj-notes"} lang="zh-CN">
                        {release.zh.map((note) => (
                          <li className="kj-body" key={note}>
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <p className="kj-body mt-4">
                      <a href={release.url} target="_blank" rel="noopener noreferrer" className="kj-link">
                        <T en="Release notes" zh="发布说明" />
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="kj-body max-w-[62ch]">
              <T en="The releases could not be loaded right now. Read them on" zh="版本记录暂时加载不出来，请到这里查看：" />{" "}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
                GitHub Releases
              </a>
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
