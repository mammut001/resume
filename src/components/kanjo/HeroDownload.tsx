"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import AppleLogo from "@/components/photoagent/AppleLogo";
import {
  APP_STORE_LIVE,
  APP_STORE_URL,
  CHANGELOG_PATH,
  DOWNLOAD_MAC_PATH,
  DOWNLOAD_WINDOWS_ARM64_PATH,
  DOWNLOAD_WINDOWS_PATH,
  GITHUB_URL,
} from "./site";

type Platform = "default" | "mac" | "windows" | "mobile";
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
  if (isIOS || isIPadOS || isAndroid) return "mobile";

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

function StackedLabel({ en, zh }: { en: string; zh: string }) {
  return (
    <span className="kj-btn-stack">
      <span>{en}</span>{" "}
      <span className="kj-btn-stack-zh">{zh}</span>
    </span>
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

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        {platform === "mobile" ? (
          <>
            <button type="button" onClick={handleShare} className="kj-btn-primary w-full sm:w-auto">
              <ShareIcon />
              <StackedLabel en="Send this page to your computer" zh="把这个页面发到电脑" />
            </button>
            {APP_STORE_LIVE ? (
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="kj-btn-secondary w-full sm:w-auto"
              >
                <AppleLogo className="size-4 shrink-0" />
                <StackedLabel en="Download on the App Store" zh="App Store 下载" />
              </a>
            ) : (
              <span aria-disabled="true" className="kj-btn-disabled w-full justify-center text-center sm:w-auto">
                <AppleLogo className="size-4 shrink-0" />
                <StackedLabel en="App Store" zh="即将上架" />
              </span>
            )}
          </>
        ) : (
          <>
            <a
              href={DOWNLOAD_MAC_PATH}
              className={platform === "mac" ? "kj-btn-primary" : "kj-btn-secondary"}
            >
              <DownloadIcon />
              Download for Mac · Mac 下载
            </a>
            <a
              href={DOWNLOAD_WINDOWS_PATH}
              className={platform === "windows" ? "kj-btn-primary" : "kj-btn-secondary"}
            >
              <DownloadIcon />
              Download for Windows · Windows 下载
            </a>
            {platform === "windows" ? (
              <a
                href={DOWNLOAD_WINDOWS_ARM64_PATH}
                className="kj-link text-[14px]"
                aria-label="Download for Windows Arm64 · Windows Arm64 下载"
              >
                Arm64
              </a>
            ) : null}
          </>
        )}
      </div>

      {platform === "mobile" ? (
        <p
          role="status"
          aria-live="polite"
          className={
            shareStatus === "idle"
              ? "kj-body text-[var(--kj-ink)]"
              : "kj-body mt-3 text-[var(--kj-ink)]"
          }
        >
          {shareStatus === "copied"
            ? "Link copied · 已复制链接"
            : shareStatus === "failed"
              ? "Couldn't copy link — copy the URL from your address bar. · 无法复制，请从地址栏复制链接。"
              : ""}
        </p>
      ) : null}

      <p className="kj-body mt-4 max-w-[62ch]">
        {platform === "windows"
          ? "Kanjo for Windows can't sync to iPhone yet."
          : "Install Kanjo on your Mac and turn on Sync to iCloud in Settings → Sync. Then open Kanjo on your iPhone. If it is already open, close it and open it again."}
      </p>
      <p className="kj-body max-w-[62ch]" lang="zh-CN">
        {platform === "windows"
          ? "Windows 版暂时不能同步到 iPhone。"
          : "在 Mac 上装好 Kanjo，再到「设置 → 同步」打开「同步到 iCloud」。然后打开 iPhone 版 Kanjo；如果已经开着，关掉重开一次。"}
      </p>

      <p className="mt-3 text-[15px] text-[var(--kj-muted)]">
        {platform === "mobile" ? (
          <>
            <a href={DOWNLOAD_MAC_PATH} className="kj-link">
              Kanjo for Mac · Mac 版下载
            </a>
            {" · "}
            <a href={DOWNLOAD_WINDOWS_PATH} className="kj-link">
              Kanjo for Windows · Windows 版下载
            </a>
          </>
        ) : APP_STORE_LIVE ? (
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
            App Store · App Store 下载
          </a>
        ) : (
          "App Store · 即将上架"
        )}
        {" · "}
        <Link href={CHANGELOG_PATH} className="kj-link">
          {latestVersion ? `v${latestVersion} Changelog · 更新日志` : "Changelog · 更新日志"}
        </Link>
        {" · "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="kj-link">
          GitHub
        </a>
      </p>
    </div>
  );
}
