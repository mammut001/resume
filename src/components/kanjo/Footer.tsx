import Image from "next/image";
import Link from "next/link";
import {
  APPS_URL,
  CHANGELOG_PATH,
  ICON_SRC,
  ISSUES_URL,
  KANJO_PATH,
  PRIVACY_PATH,
  RELEASES_URL,
  RESUME_URL,
} from "./site";

const section = (id: string) => `${KANJO_PATH}#${id}`;

export default function Footer() {
  return (
    <footer className="kj-footer">
      <div className="kj-wrap kj-footer-grid">
        <div>
          <div className="flex items-center gap-2.5 font-semibold">
            <Image src={ICON_SRC} alt="" width={28} height={28} className="size-7 rounded-[7px]" />
            Kanjo 勘定
          </div>
          <p className="kj-body mt-3 max-w-[42ch]">
            AI coding cost per repo. Free and open source (MIT), synced through your own iCloud.
          </p>
          <p className="kj-body max-w-[42ch]">
            每个 git 仓库的 AI 成本账本。免费开源（MIT），通过你自己的 iCloud 同步。
          </p>
        </div>

        <div>
          <p className="kj-kicker">Product · 产品</p>
          <ul>
            <li>
              <Link href={section("features")}>Features · 功能</Link>
            </li>
            <li>
              <Link href={section("how")}>How it works · 工作方式</Link>
            </li>
            <li>
              <Link href={section("screens")}>Screenshots · 截图</Link>
            </li>
            <li>
              <Link href={CHANGELOG_PATH}>Changelog · 更新日志</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="kj-kicker">Support · 支持</p>
          <ul>
            <li>
              <a href={ISSUES_URL} rel="noopener noreferrer" target="_blank">
                GitHub issues
              </a>
            </li>
            <li>
              <a href={RELEASES_URL} rel="noopener noreferrer" target="_blank">
                Releases · 下载
              </a>
            </li>
            <li>
              <Link href={PRIVACY_PATH}>Privacy · 隐私政策</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="kj-kicker">More · 更多</p>
          <ul>
            <li>
              <Link href={APPS_URL}>All apps · 全部应用</Link>
            </li>
            <li>
              <Link href={RESUME_URL}>Résumé</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="kj-wrap kj-footer-note">
        Kanjo is a personal project by Payton Pei. 所有金额为 API 等价估算，不是实际订阅支出。
      </div>
    </footer>
  );
}
