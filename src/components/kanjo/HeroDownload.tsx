"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import AppleLogo from "@/components/photoagent/AppleLogo";
import { T } from "./Language";
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  CHANGELOG_PATH,
  DOWNLOAD_MAC_PATH,
  DOWNLOAD_WINDOWS_ARM64_PATH,
  DOWNLOAD_WINDOWS_PATH,
  GITHUB_URL,
} from "./site";

type Platform = "default" | "mac" | "windows" | "ios" | "android";
type ShareStatus = "idle" | "copied" | "failed";

type NavigatorWithUserAgentData = Navigator & {
  userAgentData?: { platform?: string };
};

const subscribe = () => () => {};
const getServerSnapshot = (): Platform => "default";

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "default";

  const ua = navigator.userAgent || "";
  const platform = (navigator as NavigatorWithUserAgentData).userAgentData?.platform || navigator.platform || "";
  const maxTouchPoints = navigator.maxTouchPoints || 0;

  // iPadOS reports a Mac platform; treat touch-capable Macs as iPad.
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isIPadOS = maxTouchPoints > 1 && (/Mac/i.test(platform) || /Macintosh/i.test(ua));
  const isAndroid = /Android/i.test(ua);
  if (isIOS || isIPadOS) return "ios";
  if (isAndroid) return "android";

  if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
  if (/Mac/i.test(platform) || /Macintosh/i.test(ua)) return "mac";

  return "default";
}

function legacyCopyText(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

function DownloadIcon() {
  return (
    <svg
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
      <path d="m16 6-4-4-4 4" />
      <path d="M12 2v13" />
    </svg>
  );
}

export default function HeroDownload({ latestVersion }: { latestVersion: string | null }) {
  const platform = useSyncExternalStore(subscribe, detectPlatform, getServerSnapshot);
  const [shareStatus, setShareStatus] = useState<ShareStatus>("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const showShareStatus = (status: ShareStatus) => {
    setShareStatus(status);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setShareStatus("idle"), 3000);
  };

  const handleShare = async () => {
    const url = window.location.href.split("#")[0];

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "Kanjo", url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        showShareStatus("copied");
        return;
      }
    } catch {
      // Fall through to legacy copy fallback.
    }

    showShareStatus(legacyCopyText(url) ? "copied" : "failed");
  };

  const onPhone = platform === "ios" || platform === "android";

  return (
    <div className="kj-download">
      <div className="kj-download-buttons">
        {onPhone ? (
          <>
            <button type="button" onClick={handleShare} className="kj-btn-primary">
              <ShareIcon />
              <T en="Send this page to your computer" zh="把这个页面发到电脑" />
            </button>
            {platform === "ios" && APP_STORE_LIVE ? (
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="kj-btn-secondary">
                <AppleLogo className="size-4 shrink-0" />
                <T en="Get the iPhone app" zh="下载 iPhone 版" />
              </a>
            ) : null}
          </>
        ) : (
          <>
            <a
              href={DOWNLOAD_MAC_PATH}
              className={platform === "windows" ? "kj-btn-secondary kj-order-last" : "kj-btn-primary"}
            >
              <DownloadIcon />
              <T en="Download for Mac" zh="下载 Mac 版" />
            </a>
            <a
              href={DOWNLOAD_WINDOWS_PATH}
              className={platform === "windows" ? "kj-btn-primary" : "kj-btn-secondary"}
            >
              <DownloadIcon />
              <T en="Download for Windows" zh="下载 Windows 版" />
            </a>
          </>
        )}
      </div>

      {onPhone ? (
        <p role="status" aria-live="polite" className="kj-download-status">
          {shareStatus === "copied" ? (
            <T en="Link copied" zh="已复制链接" />
          ) : shareStatus === "failed" ? (
            <T
              en="Couldn't copy the link. Copy the URL from your address bar."
              zh="无法复制，请从地址栏复制链接。"
            />
          ) : null}
        </p>
      ) : null}

      <p className="kj-body kj-download-hint">
        {platform === "windows" ? (
          <T en="Kanjo for Windows can't sync to iPhone yet." zh="Windows 版暂时不能同步到 iPhone。" />
        ) : platform === "android" ? (
          <T
            en="Kanjo runs on Mac and Windows, with a companion app for iPhone. There is no Android app."
            zh="Kanjo 运行在 Mac 和 Windows 上，另有 iPhone 配套 App，没有 Android 版。"
          />
        ) : platform === "ios" ? (
          <T
            en="The iPhone app shows what your Mac works out. Install Kanjo on the Mac, turn on Sync to iCloud in Settings → Sync, then close and reopen Kanjo here."
            zh="iPhone 版展示 Mac 算出的结果。先在 Mac 上装好 Kanjo，在「设置 → 同步」打开「同步到 iCloud」，再把这里的 Kanjo 关掉重开。"
          />
        ) : (
          <T
            en="Got the iPhone app too? Turn on Sync to iCloud on the Mac, in Settings → Sync."
            zh="也装了 iPhone 版？在 Mac 的「设置 → 同步」里打开「同步到 iCloud」。"
          />
        )}
      </p>

      <ul className="kj-download-links">
        {onPhone ? (
          <>
            <li>
              <a href={DOWNLOAD_MAC_PATH} className="kj-link">
                <T en="Mac installer" zh="Mac 安装包" />
              </a>
            </li>
            <li>
              <a href={DOWNLOAD_WINDOWS_PATH} className="kj-link">
                <T en="Windows installer" zh="Windows 安装包" />
              </a>
            </li>
          </>
        ) : null}
        {platform === "windows" ? (
          <li>
            <a href={DOWNLOAD_WINDOWS_ARM64_PATH} className="kj-link">
              <T en="Windows on Arm64" zh="Windows Arm64 版" />
            </a>
          </li>
        ) : null}
        {!onPhone && APP_STORE_LIVE ? (
          <li>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
              <T en="iPhone app" zh="iPhone 版" />
            </a>
          </li>
        ) : null}
        <li>
          <Link href={CHANGELOG_PATH} className="kj-link">
            {latestVersion ? (
              <T en={`What's new in ${latestVersion}`} zh={`${latestVersion} 更新内容`} />
            ) : (
              <T en="Changelog" zh="更新日志" />
            )}
          </Link>
        </li>
        <li>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
            GitHub
          </a>
        </li>
      </ul>
    </div>
  );
}
