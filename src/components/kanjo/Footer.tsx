import Image from "next/image";
import Link from "next/link";
import { T } from "./Language";
import {
  APPS_URL,
  CHANGELOG_PATH,
  GITHUB_URL,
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
        <div className="kj-footer-about">
          <p className="kj-brand">
            <Image src={ICON_SRC} alt="" width={32} height={32} className="size-8 rounded-[9px]" />
            Kanjo 勘定
          </p>
          <p className="kj-body">
            <T
              en="AI coding cost per repo. Free and open source (MIT). A personal project by Payton Pei."
              zh="每个 git 仓库的 AI 成本账本。免费开源（MIT）。Payton Pei 的个人项目。"
            />
          </p>
        </div>

        <ul>
          <li>
            <Link href={section("features")}>
              <T en="Plans and quotas" zh="订阅与额度" />
            </Link>
          </li>
          <li>
            <Link href={section("how")}>
              <T en="How it works" zh="工作方式" />
            </Link>
          </li>
          <li>
            <Link href={section("screens")}>
              <T en="Screenshots" zh="截图" />
            </Link>
          </li>
          <li>
            <Link href={section("get")}>
              <T en="Get Kanjo" zh="获取 Kanjo" />
            </Link>
          </li>
        </ul>

        <ul>
          <li>
            <Link href={CHANGELOG_PATH}>
              <T en="Changelog" zh="更新日志" />
            </Link>
          </li>
          <li>
            <a href={RELEASES_URL} rel="noopener noreferrer" target="_blank">
              <T en="Releases" zh="全部安装包" />
            </a>
          </li>
          <li>
            <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">
              <T en="Source code" zh="源代码" />
            </a>
          </li>
          <li>
            <a href={ISSUES_URL} rel="noopener noreferrer" target="_blank">
              <T en="Support" zh="反馈与支持" />
            </a>
          </li>
        </ul>

        <ul>
          <li>
            <Link href={PRIVACY_PATH}>
              <T en="Privacy policy" zh="隐私政策" />
            </Link>
          </li>
          <li>
            <Link href={APPS_URL}>
              <T en="All apps" zh="全部应用" />
            </Link>
          </li>
          <li>
            <Link href={RESUME_URL}>
              <T en="Résumé" zh="简历" />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
