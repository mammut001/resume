import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { RootDocument } from "@/components/root-document";
import { RESUME_DATA } from "@/data/resume-data";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.paytonpei.top"),
  title: `${RESUME_DATA.name} — 软件工程师`,
  description: RESUME_DATA.summary_cn,
  alternates: {
    canonical: "/zh",
    languages: {
      en: "/",
      fr: "/fr",
      "zh-CN": "/zh",
      "x-default": "/",
    },
  },
  openGraph: {
    title: `${RESUME_DATA.name} — 软件工程师`,
    description: RESUME_DATA.summary_cn,
    url: "https://cv.paytonpei.top/zh",
    siteName: `${RESUME_DATA.name} — Resume & Portfolio`,
    type: "profile",
    locale: "zh_CN",
    images: [RESUME_DATA.avatarUrl],
  },
  twitter: {
    card: "summary",
    title: `${RESUME_DATA.name} — 软件工程师`,
    description: RESUME_DATA.summary_cn,
    images: [RESUME_DATA.avatarUrl],
  },
};

export default function ChineseResumeLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="zh-CN">{children}</RootDocument>;
}
