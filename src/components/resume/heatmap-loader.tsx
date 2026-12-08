"use client";

import dynamic from "next/dynamic";

// The calendar renders nothing until it is mounted, so it never needs to be in the initial bundle.
const Heatmap = dynamic(() => import("./heatmap").then((m) => m.Heatmap), {
  ssr: false,
  loading: () => <div className="min-h-[240px]" />,
});

export function HeatmapLoader() {
  return <Heatmap />;
}
