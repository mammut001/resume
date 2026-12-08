import type { Metadata } from "next";
import React from "react";
import "@/app/globals.css";
import { RootDocument } from "@/components/root-document";

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.paytonpei.top"),
};

export default function PhotoAgentRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
