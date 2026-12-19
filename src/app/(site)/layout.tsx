import type { Metadata, Viewport } from "next";
import React from "react";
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
  title: {
    default: `${RESUME_DATA.name} — Software Engineer`,
    template: `%s | ${RESUME_DATA.name}`,
  },
  description: RESUME_DATA.summary,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/fr",
      "zh-CN": "/zh",
      "x-default": "/",
    },
  },
  openGraph: {
    title: `${RESUME_DATA.name} — Software Engineer`,
    description: RESUME_DATA.summary,
    url: "https://cv.paytonpei.top",
    siteName: `${RESUME_DATA.name} — Resume & Portfolio`,
    type: "profile",
    images: [RESUME_DATA.avatarUrl],
  },
  twitter: {
    card: "summary",
    title: `${RESUME_DATA.name} — Software Engineer`,
    description: RESUME_DATA.summary,
    images: [RESUME_DATA.avatarUrl],
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
