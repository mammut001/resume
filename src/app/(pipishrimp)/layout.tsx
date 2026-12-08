import type { Metadata } from "next";
import React from "react";
import "@/app/globals.css";
import "@/components/pipishrimp/pipishrimp.css";
import { RootDocument } from "@/components/root-document";
import { getServerLanguage } from "@/components/pipishrimp/serverLanguage";
import type { Language } from "@/components/pipishrimp/translations";

const HTML_LANG: Record<Language, string> = {
  en: "en",
  fr: "fr",
  zh: "zh-CN",
  ko: "ko",
  vi: "vi",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.paytonpei.top"),
  title: {
    default: "PipiShrimp",
    template: "%s · PipiShrimp",
  },
  description:
    "PipiShrimp is a local-first agent. One Rust core serves a terminal UI and a Tauri desktop client. Projects, tools, and chat history stay on your machine.",
  alternates: {
    canonical: "/pipishrimp",
  },
  icons: {
    icon: "/pipishrimp/shrimp-avatar-256.png",
  },
  openGraph: {
    type: "website",
    siteName: "PipiShrimp",
    url: "/pipishrimp",
    title: "PipiShrimp",
    description:
      "A local-first agent core with a terminal UI and a desktop client.",
    images: [
      {
        url: "/pipishrimp/shrimp-avatar-256.png",
        alt: "PipiShrimp",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "PipiShrimp",
    description:
      "A local-first agent core with a terminal UI and a desktop client.",
    images: ["/pipishrimp/shrimp-avatar-256.png"],
  },
};

export default async function PipishrimpRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const language = await getServerLanguage();
  return <RootDocument lang={HTML_LANG[language]}>{children}</RootDocument>;
}
