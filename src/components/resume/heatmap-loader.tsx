"use client";

import dynamic from "next/dynamic";

import type { Lang } from "@/data/resume-locale";

// The calendar renders nothing until it is mounted, so it never needs to be in the initial bundle.
const Heatmap = dynamic(() => import("./heatmap").then((m) => m.Heatmap), {
  ssr: false,
  loading: () => <div className="min-h-[248px]" />,
});

export function HeatmapLoader({ lang }: { lang: Lang }) {
  return <Heatmap lang={lang} />;
}
