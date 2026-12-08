import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { RootDocument } from "@/components/root-document";
import { HREFLANG, LOCALES, isLocale } from "@/components/photoagent/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.paytonpei.top"),
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function PhotoAgentLangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <RootDocument lang={HREFLANG[lang]}>{children}</RootDocument>;
}
