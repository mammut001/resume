"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { useResumeLocale } from "@/data/resume-locale";
import {
  countDistinctModels,
  type ModelUsage,
  type PeriodUsage,
  type ProviderUsage,
  type TokenUsageData,
} from "@/data/token-usage";
import { cn } from "@/lib/utils";
import type { Lang } from "@/store/useLanguageStore";

export const PROVIDER_COLORS: Record<string, string> = {
  anthropic: "#D97706",
  openai: "#10B981",
  google: "#3B82F6",
  xai: "#8B5CF6",
  meta: "#C026D3",
  alibaba: "#F97316",
  deepseek: "#06B6D4",
  moonshot: "#EC4899",
  minimax: "#F43F5E",
  zhipu: "#6366F1",
  stepfun: "#0D9488",
  other: "#71717A",
};

export const PROVIDER_ORDER = [
  "anthropic",
  "openai",
  "google",
  "xai",
  "meta",
  "alibaba",
  "deepseek",
  "moonshot",
  "minimax",
  "zhipu",
  "stepfun",
  "other",
];

export function getProviderColor(provider: string): string {
  return PROVIDER_COLORS[provider] ?? PROVIDER_COLORS.other;
}

export function getProviderOrder(provider: string): number {
  const idx = PROVIDER_ORDER.indexOf(provider);
  return idx === -1 ? PROVIDER_ORDER.indexOf("other") : idx;
}

const localeCodeMap: Record<Lang, string> = {
  english: "en",
  french: "fr",
  chinese: "zh-CN",
};

type RangeOption =
  | "latest_week"
  | "this_month"
  | "12_weeks"
  | "12_months"
  | "all_time";

function formatTokens(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(localeCodeMap[lang], {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);
}

function formatCost(costUsd: number, lang: Lang): string {
  return new Intl.NumberFormat(localeCodeMap[lang], {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(costUsd);
}

function formatUpdatedDate(dateStr: string | undefined, lang: Lang): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat(localeCodeMap[lang], {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch {
    return "";
  }
}

function formatWeekRange(startDateStr: string, endDateStr: string, lang: Lang): string {
  const d1 = new Date(startDateStr + "T00:00:00");
  const d2 = new Date(endDateStr + "T00:00:00");
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
    return `${startDateStr} – ${endDateStr}`;
  }

  if (lang === "chinese") {
    const m1 = d1.getMonth() + 1;
    const day1 = d1.getDate();
    const m2 = d2.getMonth() + 1;
    const day2 = d2.getDate();
    if (m1 === m2) {
      return `${m1}月${day1}日–${day2}日`;
    }
    return `${m1}月${day1}日–${m2}月${day2}日`;
  }

  const loc = lang === "french" ? "fr" : "en";
  const dtf = new Intl.DateTimeFormat(loc, { month: "short", day: "numeric" });
  if (typeof dtf.formatRange === "function") {
    return dtf.formatRange(d1, d2);
  }
  return `${dtf.format(d1)} – ${dtf.format(d2)}`;
}

function formatPeriodLabel(periodKey: string, start: string | undefined, lang: Lang): string {
  if (periodKey.includes("-W")) {
    if (start) {
      const parts = start.split("-");
      if (parts.length === 3) {
        return `${parts[1]}/${parts[2]}`;
      }
    }
    const match = periodKey.match(/W(\d+)/);
    return match ? `W${match[1]}` : periodKey;
  }

  const parts = periodKey.split("-");
  if (parts.length === 2) {
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const d = new Date(year, month - 1, 1);
    if (!isNaN(d.getTime())) {
      return new Intl.DateTimeFormat(localeCodeMap[lang], {
        month: "short",
      }).format(d);
    }
  }

  return periodKey;
}

function formatPeriodFullTitle(
  period: PeriodUsage,
  allTimeLabel: string,
  lang: Lang
): string {
  if (period.period === "all") {
    return allTimeLabel;
  }
  if (period.period.includes("-W")) {
    const startStr = period.start ?? period.first_day;
    return formatWeekRange(startStr, period.last_day, lang);
  }
  const parts = period.period.split("-");
  if (parts.length === 2) {
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const d = new Date(year, month - 1, 1);
    if (!isNaN(d.getTime())) {
      if (lang === "chinese") {
        return `${year}年${month}月`;
      }
      return new Intl.DateTimeFormat(localeCodeMap[lang], {
        year: "numeric",
        month: "long",
      }).format(d);
    }
  }
  return period.period;
}

function getDaysInMonth(periodStr: string | null | undefined): number {
  if (!periodStr) return 30;
  const parts = periodStr.split("-");
  if (parts.length >= 2) {
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    if (!isNaN(year) && !isNaN(month) && month >= 1 && month <= 12) {
      return new Date(year, month, 0).getDate();
    }
  }
  return 30;
}

function getElapsedDaysInMonth(periodUsage: PeriodUsage | null | undefined): number {
  if (!periodUsage) return 1;
  if (periodUsage.last_day) {
    const parts = periodUsage.last_day.split("-");
    if (parts.length === 3) {
      const day = Number(parts[2]);
      if (!isNaN(day) && day >= 1) {
        return day;
      }
    }
  }
  return Math.max(1, getDaysInMonth(periodUsage.period));
}

/** Number of calendar days covered by a period, inclusive of both ends. */
function getPeriodSpanDays(period: PeriodUsage, fallback: number): number {
  const d1 = new Date(period.first_day + "T00:00:00").getTime();
  const d2 = new Date(period.last_day + "T00:00:00").getTime();
  if (isNaN(d1) || isNaN(d2) || d2 < d1) return fallback;
  return Math.round((d2 - d1) / (1000 * 3600 * 24)) + 1;
}

function getThisMonthButtonLabel(
  latestMonthPeriod: string | undefined,
  generatedAt: string | undefined,
  thisMonthLabel: string,
  lang: Lang
): string {
  if (!latestMonthPeriod) return thisMonthLabel;

  const genMonth = generatedAt
    ? generatedAt.slice(0, 7)
    : new Date().toISOString().slice(0, 7);

  if (latestMonthPeriod === genMonth) {
    return thisMonthLabel;
  }

  const parts = latestMonthPeriod.split("-");
  if (parts.length === 2) {
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const d = new Date(year, month - 1, 1);
    if (!isNaN(d.getTime())) {
      if (lang === "chinese") {
        return `${month}月`;
      }
      const loc = lang === "french" ? "fr" : "en";
      const name = new Intl.DateTimeFormat(loc, { month: "long" }).format(d);
      return name.charAt(0).toUpperCase() + name.slice(1);
    }
  }

  return thisMonthLabel;
}

function CostInfoTooltip({
  note,
  ariaLabel,
}: {
  note: string;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-flex items-center ml-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-describedby={open ? tooltipId : undefined}
        className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors focus:outline-hidden focus:ring-1 focus:ring-ring"
        aria-label={ariaLabel}
      >
        <Info className="size-3.5" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-md border bg-popover p-2.5 text-xs text-popover-foreground shadow-md transition-all pointer-events-none"
        >
          <span className="block leading-relaxed">{note}</span>
        </span>
      )}
    </span>
  );
}

function ProviderModelBadges({
  provider,
  topModelsMap,
  labels,
  language,
  size = "md",
}: {
  provider: ProviderUsage;
  topModelsMap: Record<string, ModelUsage[]>;
  labels: ReturnType<typeof useResumeLocale>["labels"];
  language: Lang;
  size?: "sm" | "md";
}) {
  const badgeClass =
    size === "sm"
      ? "text-[10px] font-mono font-normal px-1.5 py-0"
      : "text-[11px] font-mono font-normal px-1.5 py-0";

  if (Array.isArray(provider.models)) {
    const sorted = [...provider.models].sort(
      (a, b) => b.tokens_total - a.tokens_total
    );
    const displayed = sorted.slice(0, 3);
    const remaining = sorted.slice(3);

    const remainingTooltip =
      remaining.length > 0
        ? labels.moreModelsAriaLabel
            .replace("{count}", String(remaining.length))
            .replace(
              "{models}",
              remaining
                .map(
                  (m) =>
                    `${m.model} (${labels.tokensCount.replace(
                      "{amount}",
                      formatTokens(m.tokens_total, language)
                    )})`
                )
                .join(", ")
            )
        : "";

    return (
      <>
        {displayed.map((m) => (
          <Badge key={m.model} variant="secondary" className={badgeClass}>
            {m.model}
          </Badge>
        ))}
        {remaining.length > 0 && (
          <Badge
            variant="secondary"
            className={cn(badgeClass, "cursor-default")}
            title={remainingTooltip}
            aria-label={remainingTooltip}
          >
            {labels.moreModels.replace("{count}", String(remaining.length))}
          </Badge>
        )}
      </>
    );
  }

  const fallbackModels = (topModelsMap[provider.provider] || []).slice(0, 2);
  return (
    <>
      {fallbackModels.map((m) => (
        <Badge key={m.model} variant="secondary" className={badgeClass}>
          {m.model}
        </Badge>
      ))}
    </>
  );
}

function ProviderDetailPopover({
  id,
  provider,
  topModelsMap,
  labels,
  language,
}: {
  id?: string;
  provider: ProviderUsage;
  topModelsMap: Record<string, ModelUsage[]>;
  labels: ReturnType<typeof useResumeLocale>["labels"];
  language: Lang;
}) {
  const models: { model: string; tokens_total: number; cost_usd: number }[] = [
    ...(provider.models ?? topModelsMap[provider.provider] ?? []),
  ].sort((a, b) => b.tokens_total - a.tokens_total);
  const total = provider.tokens.total || 1;
  const breakdown: [string, number][] = [
    [labels.tokenInput, provider.tokens.input],
    [labels.tokenOutput, provider.tokens.output],
    [labels.tokenCacheRead, provider.tokens.cache_read],
    [labels.tokenCacheWrite, provider.tokens.cache_write],
  ];
  const color = getProviderColor(provider.provider);
  return (
    <div
      id={id}
      role="tooltip"
      className="absolute left-0 right-0 sm:left-auto sm:w-80 top-full mt-1 z-50 rounded-md border bg-popover p-3 text-xs text-popover-foreground shadow-lg pointer-events-none animate-in fade-in-0 zoom-in-95"
    >
      <div className="flex items-center justify-between gap-2 border-b pb-1.5 mb-2 font-semibold">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
          {provider.label}
        </span>
        <span className="font-mono text-muted-foreground">
          {formatTokens(provider.tokens.total, language)} · ≈{" "}
          {formatCost(provider.cost_usd, language)}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1 mb-2 text-[10px]">
        {breakdown.map(([k, v]) => (
          <div key={k} className="rounded bg-muted/60 px-1.5 py-1">
            <div className="text-muted-foreground truncate">{k}</div>
            <div className="font-mono text-foreground">{formatTokens(v, language)}</div>
          </div>
        ))}
      </div>
      {models.length > 0 && (
        <div className="space-y-1.5">
          {models.map((m) => {
            const pct = (m.tokens_total / total) * 100;
            return (
              <div key={m.model} className="space-y-0.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono truncate text-foreground">{m.model}</span>
                  <span className="font-mono text-muted-foreground shrink-0">
                    {formatTokens(m.tokens_total, language)} ({pct.toFixed(1)}%) · ≈{" "}
                    {formatCost(m.cost_usd, language)}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.max(1, pct)}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TokenUsageContent({ data }: { data: TokenUsageData }) {
  const { labels, language } = useResumeLocale();
  const uid = useId();
  const [range, setRange] = useState<RangeOption>("this_month");
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  const [hoveredProvider, setHoveredProvider] = useState<string | null>(null);
  const dimFor = (provider: string) =>
    hoveredProvider !== null && hoveredProvider !== provider;

  const months = useMemo(() => data.months ?? [], [data]);
  const weeks = useMemo(() => data.weeks ?? [], [data]);
  const allTimePeriod = data.all_time ?? null;
  const latestMonth = months[months.length - 1];
  const previousMonth = months.length >= 2 ? months[months.length - 2] : null;
  const latestWeek = weeks[weeks.length - 1];
  const previousWeek = weeks.length >= 2 ? weeks[weeks.length - 2] : null;
  const isSnapshot = range === "this_month" || range === "latest_week";
  const snapshotPeriod = range === "latest_week" ? latestWeek : latestMonth;

  const periodsForChart: PeriodUsage[] = useMemo(() => {
    if (range === "12_weeks") {
      return weeks.slice(-12);
    }
    if (range === "12_months") {
      return months.slice(-12);
    }
    if (range === "all_time") {
      return months;
    }
    return [];
  }, [range, weeks, months]);

  const {
    totalTokens,
    inOutTokens,
    totalCost,
    providersList,
    topModelsMap,
    dailyAvg,
    daysCount,
    uniqueProvidersCount,
    uniqueModelsCount,
    momPct,
    previousDailyAvg,
  } = useMemo(() => {
    if (isSnapshot) {
      const current = snapshotPeriod;
      const previous = range === "latest_week" ? previousWeek : previousMonth;
      if (!current) {
        return {
          totalTokens: 0,
          inOutTokens: 0,
          totalCost: 0,
          providersList: [],
          topModelsMap: {},
          dailyAvg: null,
          daysCount: null,
          uniqueProvidersCount: 0,
          uniqueModelsCount: 0,
          momPct: null,
          previousDailyAvg: null,
        };
      }

      const tot = current.tokens.total;
      const io = current.tokens.input + current.tokens.output;
      const cost = current.cost_usd;

      let pctChange: number | null = null;
      let prevDailyAvg: number | null = null;
      if (previous && previous.tokens.total > 0) {
        // The latest period is usually still in progress, so compare daily averages.
        const currentElapsedDays =
          range === "latest_week"
            ? getPeriodSpanDays(current, 7)
            : getElapsedDaysInMonth(current);
        const prevDays =
          range === "latest_week"
            ? getPeriodSpanDays(previous, 7)
            : getDaysInMonth(previous.period);
        const currentDailyAvg = tot / currentElapsedDays;
        prevDailyAvg = previous.tokens.total / prevDays;
        if (prevDailyAvg > 0) {
          pctChange = Math.round(
            ((currentDailyAvg - prevDailyAvg) / prevDailyAvg) * 100
          );
        }
      }

      const modelsByProv: Record<string, ModelUsage[]> = {};
      for (const m of current.top_models) {
        if (!modelsByProv[m.provider]) modelsByProv[m.provider] = [];
        modelsByProv[m.provider].push(m);
      }

      return {
        totalTokens: tot,
        inOutTokens: io,
        totalCost: cost,
        providersList: current.by_provider,
        topModelsMap: modelsByProv,
        dailyAvg: null,
        daysCount: null,
        uniqueProvidersCount: current.by_provider.length,
        uniqueModelsCount: countDistinctModels([current]),
        momPct: pctChange,
        previousDailyAvg: prevDailyAvg,
      };
    }

    // The summary ships a real all-time period; aggregating months loses the
    // per-provider input/output/cache breakdown the detail panel renders.
    if (range === "all_time" && allTimePeriod) {
      const p = allTimePeriod;
      const allTimeModelsByProv: Record<string, ModelUsage[]> = {};
      for (const m of p.top_models) {
        if (!allTimeModelsByProv[m.provider]) allTimeModelsByProv[m.provider] = [];
        allTimeModelsByProv[m.provider].push(m);
      }
      const start = new Date(p.first_day).getTime();
      const end = new Date(p.last_day).getTime();
      const spanDays =
        !isNaN(start) && !isNaN(end) && end >= start
          ? Math.max(1, Math.round((end - start) / (1000 * 3600 * 24)) + 1)
          : 1;

      return {
        totalTokens: p.tokens.total,
        inOutTokens: p.tokens.input + p.tokens.output,
        totalCost: p.cost_usd,
        providersList: p.by_provider,
        topModelsMap: allTimeModelsByProv,
        dailyAvg: Math.round(p.tokens.total / spanDays),
        daysCount: spanDays,
        uniqueProvidersCount: p.by_provider.length,
        uniqueModelsCount: countDistinctModels([p]),
        momPct: null,
        previousDailyAvg: null,
      };
    }

    const periods = periodsForChart;
    let tot = 0;
    let inOut = 0;
    let cost = 0;

    const provAgg: Record<
      string,
      {
        provider: string;
        label: string;
        tokensTotal: number;
        costUsd: number;
        models?: Record<
          string,
          { model: string; tokensTotal: number; costUsd: number }
        >;
      }
    > = {};
    const modelAgg: Record<
      string,
      { model: string; provider: string; tokensTotal: number; costUsd: number }
    > = {};

    for (const p of periods) {
      tot += p.tokens.total;
      inOut += p.tokens.input + p.tokens.output;
      cost += p.cost_usd;

      for (const pr of p.by_provider) {
        if (!provAgg[pr.provider]) {
          provAgg[pr.provider] = {
            provider: pr.provider,
            label: pr.label,
            tokensTotal: 0,
            costUsd: 0,
          };
        }
        provAgg[pr.provider].tokensTotal += pr.tokens.total;
        provAgg[pr.provider].costUsd += pr.cost_usd;

        if (pr.models) {
          if (!provAgg[pr.provider].models) {
            provAgg[pr.provider].models = {};
          }
          const provModels = provAgg[pr.provider].models!;
          for (const m of pr.models) {
            if (!provModels[m.model]) {
              provModels[m.model] = {
                model: m.model,
                tokensTotal: 0,
                costUsd: 0,
              };
            }
            provModels[m.model].tokensTotal += m.tokens_total;
            provModels[m.model].costUsd += m.cost_usd;
          }
        }
      }

      for (const tm of p.top_models) {
        if (!modelAgg[tm.model]) {
          modelAgg[tm.model] = {
            model: tm.model,
            provider: tm.provider,
            tokensTotal: 0,
            costUsd: 0,
          };
        }
        modelAgg[tm.model].tokensTotal += tm.tokens_total;
        modelAgg[tm.model].costUsd += tm.cost_usd;
      }
    }

    const sortedProviders: ProviderUsage[] = Object.values(provAgg)
      .map((item) => ({
        provider: item.provider,
        label: item.label,
        tokens: {
          input: 0,
          output: 0,
          cache_read: 0,
          cache_write: 0,
          total: item.tokensTotal,
        },
        cost_usd: Number(item.costUsd.toFixed(2)),
        models: item.models
          ? Object.values(item.models)
              .map((m) => ({
                model: m.model,
                tokens_total: m.tokensTotal,
                cost_usd: Number(m.costUsd.toFixed(2)),
              }))
              .sort((a, b) => b.tokens_total - a.tokens_total)
          : undefined,
      }))
      .sort((a, b) => b.tokens.total - a.tokens.total);

    const sortedModels = Object.values(modelAgg).sort(
      (a, b) => b.tokensTotal - a.tokensTotal
    );

    const modelsByProv: Record<string, ModelUsage[]> = {};
    for (const sm of sortedModels) {
      if (!modelsByProv[sm.provider]) modelsByProv[sm.provider] = [];
      modelsByProv[sm.provider].push({
        model: sm.model,
        provider: sm.provider,
        tokens_total: sm.tokensTotal,
        cost_usd: sm.costUsd,
      });
    }

    let days = 1;
    if (periods.length > 0) {
      const first = periods[0];
      const last = periods[periods.length - 1];
      const d1 = new Date(first.first_day).getTime();
      const d2 = new Date(last.last_day).getTime();
      if (!isNaN(d1) && !isNaN(d2) && d2 >= d1) {
        days = Math.max(1, Math.round((d2 - d1) / (1000 * 3600 * 24)) + 1);
      } else {
        days = periods.length * (range === "12_weeks" ? 7 : 30);
      }
    }
    const daily = Math.round(tot / days);

    return {
      totalTokens: tot,
      inOutTokens: inOut,
      totalCost: Number(cost.toFixed(2)),
      providersList: sortedProviders,
      topModelsMap: modelsByProv,
      dailyAvg: daily,
      daysCount: days,
      uniqueProvidersCount: sortedProviders.length,
      uniqueModelsCount: countDistinctModels(periods),
      momPct: null,
      previousDailyAvg: null,
    };
  }, [
    range,
    isSnapshot,
    snapshotPeriod,
    previousMonth,
    previousWeek,
    periodsForChart,
    allTimePeriod,
  ]);

  const maxPeriodTokens = useMemo(() => {
    if (periodsForChart.length === 0) return 1;
    return Math.max(...periodsForChart.map((p) => p.tokens.total), 1);
  }, [periodsForChart]);

  const thisMonthBtnLabel = useMemo(() => {
    return getThisMonthButtonLabel(
      latestMonth?.period,
      data.generated_at,
      labels.thisMonth,
      language
    );
  }, [latestMonth?.period, data.generated_at, labels.thisMonth, language]);

  const rangeButtons: { value: RangeOption; label: string }[] = [
    ...(latestWeek
      ? [{ value: "latest_week" as const, label: labels.latestWeek }]
      : []),
    { value: "this_month", label: thisMonthBtnLabel },
    { value: "12_weeks", label: labels.twelveWeeks },
    { value: "12_months", label: labels.twelveMonths },
    { value: "all_time", label: labels.allTime },
  ];

  const updatedText = formatUpdatedDate(data.generated_at, language);

  return (
    <Section id="ai-usage" className="print:hidden space-y-6">
      {/* 1. Header with Range Switch and Updated Date */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b pb-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <SectionHeading className="border-b-0 pb-0">
            {labels.aiUsage}
          </SectionHeading>
          {updatedText ? (
            <span className="text-xs text-muted-foreground font-mono">
              {labels.updated} {updatedText}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1 rounded-lg border bg-muted/40 p-0.5 text-xs font-medium self-start sm:self-auto">
          {rangeButtons.map((btn) => (
            <button
              key={btn.value}
              type="button"
              aria-pressed={range === btn.value}
              onClick={() => {
                setRange(btn.value);
                setHoveredBarIndex(null);
              }}
              className={cn(
                "rounded-md px-2.5 py-1 transition-all duration-150",
                range === btn.value
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Four Metric Cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {/* Card 1: Total Tokens */}
        <Card className="p-3 sm:p-4 bg-card/60 border shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-foreground/20">
          <div className="text-xs text-muted-foreground font-medium">
            {labels.totalTokens}
          </div>
          <div className="text-xl sm:text-2xl font-bold tracking-tight mt-1 font-mono">
            {formatTokens(totalTokens, language)}
          </div>
          <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 truncate">
            {labels.includingInOut.replace(
              "{amount}",
              formatTokens(inOutTokens, language)
            )}
          </div>
        </Card>

        {/* Card 2: Cost */}
        <Card className="p-3 sm:p-4 bg-card/60 border shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-foreground/20">
          <div className="text-xs text-muted-foreground font-medium flex items-center">
            <span>{labels.equivalentCost}</span>
            <CostInfoTooltip
              note={labels.costNote}
              ariaLabel={labels.costNoteAriaLabel}
            />
          </div>
          <div className="text-xl sm:text-2xl font-bold tracking-tight mt-1 font-mono">
            ≈ {formatCost(totalCost, language)}
          </div>
          <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 truncate">
            {labels.currencyNote}
          </div>
        </Card>

        {/* Card 3: MoM change or Daily average */}
        <Card className="p-3 sm:p-4 bg-card/60 border shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-foreground/20">
          {isSnapshot ? (
            <>
              <div className="text-xs text-muted-foreground font-medium">
                {range === "latest_week"
                  ? labels.vsPreviousWeek
                  : labels.vsPreviousMonth}
              </div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight mt-1 font-mono text-foreground">
                {momPct !== null ? (
                  <span>
                    {momPct >= 0 ? "↑" : "↓"} {Math.abs(momPct)}%
                  </span>
                ) : (
                  "—"
                )}
              </div>
              <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 truncate">
                {previousDailyAvg !== null
                  ? (range === "latest_week"
                      ? labels.vsPreviousWeekValue
                      : labels.vsPreviousMonthValue
                    ).replace(
                      "{amount}",
                      formatTokens(previousDailyAvg, language)
                    )
                  : "—"}
              </div>
            </>
          ) : (
            <>
              <div className="text-xs text-muted-foreground font-medium">
                {labels.dailyAverage}
              </div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight mt-1 font-mono">
                {dailyAvg !== null ? formatTokens(dailyAvg, language) : "—"}
              </div>
              <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 truncate">
                {daysCount
                  ? labels.overDays.replace("{days}", String(daysCount))
                  : ""}
              </div>
            </>
          )}
        </Card>

        {/* Card 4: Providers & Models */}
        <Card className="p-3 sm:p-4 bg-card/60 border shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-foreground/20">
          <div className="text-xs text-muted-foreground font-medium">
            {labels.providersAndModels}
          </div>
          <div className="text-xl sm:text-2xl font-bold tracking-tight mt-1 font-mono">
            {uniqueProvidersCount} · {uniqueModelsCount}
          </div>
          <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 truncate">
            {labels.providersCount.replace("{count}", String(uniqueProvidersCount))}
            {" · "}
            {labels.modelsCount.replace("{count}", String(uniqueModelsCount))}
          </div>
        </Card>
      </div>

      {/* 3. Stacked Bar Chart OR "This Month" Horizontal Segmented Bar */}
      {isSnapshot && snapshotPeriod ? (
        <div className="rounded-lg border bg-card/40 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground font-medium">
            <span>
              {range === "latest_week"
                ? labels.weeklyDistribution
                : labels.monthlyDistribution}
            </span>
            <span className="font-mono text-right">
              {range === "latest_week"
                ? `${formatPeriodFullTitle(snapshotPeriod, labels.allTime, language)} · `
                : ""}
              {labels.tokensCount.replace(
                "{amount}",
                formatTokens(totalTokens, language)
              )}
            </span>
          </div>

          <div
            role="group"
            aria-label={`${
              range === "latest_week"
                ? labels.weeklyDistribution
                : labels.monthlyDistribution
            }: ${snapshotPeriod.by_provider
              .filter((p) => p.tokens.total > 0)
              .map(
                (p) =>
                  `${p.label} ${Math.round(
                    (p.tokens.total / (totalTokens || 1)) * 100
                  )}%`
              )
              .join(", ")}`}
            className="flex h-5 w-full overflow-hidden rounded-md bg-muted/60 p-0.5 gap-0.5 shadow-inner"
          >
            {snapshotPeriod.by_provider
              .filter((p) => p.tokens.total > 0)
              .map((p) => {
                const pct = (p.tokens.total / (totalTokens || 1)) * 100;
                const color = getProviderColor(p.provider);
                const segmentLabel = `${p.label}: ${formatTokens(
                  p.tokens.total,
                  language
                )} (${pct.toFixed(1)}%) · ≈ ${formatCost(p.cost_usd, language)}`;
                return (
                  <button
                    key={p.provider}
                    type="button"
                    aria-label={segmentLabel}
                    className={cn(
                      "h-full transition-all duration-200 cursor-pointer first:rounded-l-[3px] last:rounded-r-[3px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      dimFor(p.provider) ? "opacity-30" : "opacity-100",
                      hoveredProvider === p.provider && "brightness-110"
                    )}
                    style={{ width: `${pct}%`, backgroundColor: color }}
                    onMouseEnter={() => setHoveredProvider(p.provider)}
                    onMouseLeave={() => setHoveredProvider(null)}
                    onFocus={() => setHoveredProvider(p.provider)}
                    onBlur={() => setHoveredProvider(null)}
                    title={segmentLabel}
                  />
                );
              })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs">
            {snapshotPeriod.by_provider
              .filter((p) => p.tokens.total > 0)
              .map((p) => {
                const pct = (p.tokens.total / (totalTokens || 1)) * 100;
                const color = getProviderColor(p.provider);
                return (
                  <div
                    key={p.provider}
                    className={cn(
                      "flex items-center gap-1.5 cursor-default transition-opacity duration-200",
                      dimFor(p.provider) && "opacity-40"
                    )}
                    onMouseEnter={() => setHoveredProvider(p.provider)}
                    onMouseLeave={() => setHoveredProvider(null)}
                  >
                    <span
                      className="size-2 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="font-medium text-foreground">{p.label}</span>
                    <span className="font-mono text-muted-foreground">
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      ) : (
        <div className="rounded-lg border bg-card/40 p-4 sm:p-5">
          <div
            role="group"
            aria-label={`${labels.chartAriaLabel} (${labels.periodsCount.replace(
              "{count}",
              String(periodsForChart.length)
            )})`}
            className="relative h-48 sm:h-56 w-full pt-4 pb-6 flex items-end gap-1.5 sm:gap-2.5 border-b border-border/40"
          >
            {/* Horizontal guideline */}
            <div className="absolute top-2 right-0 text-[10px] font-mono text-muted-foreground/70 pointer-events-none">
              {labels.maxLabel} {formatTokens(maxPeriodTokens, language)}
            </div>
            <div className="absolute inset-x-0 top-6 border-b border-dashed border-border/30 pointer-events-none" />
            <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-border/30 pointer-events-none" />

            {/* Bars */}
            {periodsForChart.map((period, idx) => {
              const heightPct = Math.max(
                3,
                Math.round((period.tokens.total / maxPeriodTokens) * 100)
              );
              const isHovered = hoveredBarIndex === idx;
              const barTooltipId = `${uid}-bar-${idx}`;
              const barLabel = `${formatPeriodFullTitle(
                period,
                labels.allTime,
                language
              )}: ${labels.tokensCount.replace(
                "{amount}",
                formatTokens(period.tokens.total, language)
              )} · ≈ ${formatCost(period.cost_usd, language)}`;

              // Stable stacking order
              const sortedSegments = [...period.by_provider]
                .filter((p) => p.tokens.total > 0)
                .sort(
                  (a, b) =>
                    getProviderOrder(a.provider) - getProviderOrder(b.provider)
                );

              return (
                <button
                  key={period.period}
                  type="button"
                  aria-label={barLabel}
                  aria-expanded={isHovered}
                  aria-describedby={isHovered ? barTooltipId : undefined}
                  className="relative flex flex-1 flex-col items-center justify-end h-full min-w-0 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  onMouseEnter={() => setHoveredBarIndex(idx)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                  onFocus={() => setHoveredBarIndex(idx)}
                  onBlur={() => setHoveredBarIndex(null)}
                  onClick={() =>
                    setHoveredBarIndex(hoveredBarIndex === idx ? null : idx)
                  }
                >
                  {/* Tooltip on hover */}
                  {isHovered && (
                    <div
                      id={barTooltipId}
                      role="tooltip"
                      className={cn(
                        "absolute bottom-full mb-2 z-50 w-56 sm:w-64 rounded-md border bg-popover p-2.5 text-xs text-popover-foreground shadow-lg pointer-events-none",
                        idx < 2
                          ? "left-0"
                          : idx >= periodsForChart.length - 2
                          ? "right-0"
                          : "left-1/2 -translate-x-1/2"
                      )}
                    >
                      <div className="font-semibold text-foreground border-b pb-1 mb-1.5 flex items-center justify-between gap-2">
                        <span className="shrink-0">
                          {formatPeriodFullTitle(
                            period,
                            labels.allTime,
                            language
                          )}
                        </span>
                        <span className="font-mono text-muted-foreground shrink-0 text-right">
                          ≈ {formatCost(period.cost_usd, language)}
                        </span>
                      </div>
                      <div className="font-mono text-muted-foreground text-[11px] mb-1.5">
                        {labels.tokensCount.replace(
                          "{amount}",
                          formatTokens(period.tokens.total, language)
                        )}
                      </div>
                      <div className="space-y-1">
                        {period.by_provider
                          .filter((p) => p.tokens.total > 0)
                          .map((p) => {
                            const segPct = (
                              (p.tokens.total / (period.tokens.total || 1)) *
                              100
                            ).toFixed(1);
                            const c = getProviderColor(p.provider);
                            return (
                              <div
                                key={p.provider}
                                className="flex items-center justify-between gap-1 text-[11px]"
                              >
                                <div className="flex items-center gap-1.5 truncate">
                                  <span
                                    className="size-2 rounded-full shrink-0"
                                    style={{ backgroundColor: c }}
                                  />
                                  <span className="truncate text-foreground">
                                    {p.label}
                                  </span>
                                </div>
                                <span className="font-mono text-muted-foreground shrink-0">
                                  {formatTokens(p.tokens.total, language)} ({segPct}%)
                                </span>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {/* Stacked bar */}
                  <div
                    className={cn(
                      "w-full max-w-[24px] sm:max-w-[32px] mx-auto flex flex-col-reverse rounded-t-sm overflow-hidden transition-all duration-150",
                      isHovered
                        ? "ring-2 ring-foreground/30 brightness-110"
                        : "opacity-90 hover:opacity-100"
                    )}
                    style={{ height: `${heightPct}%` }}
                  >
                    {sortedSegments.map((seg) => {
                      const segHeight =
                        (seg.tokens.total / (period.tokens.total || 1)) * 100;
                      const c = getProviderColor(seg.provider);
                      return (
                        <div
                          key={seg.provider}
                          className={cn(
                            "transition-opacity duration-200",
                            dimFor(seg.provider) && "opacity-25"
                          )}
                          style={{
                            height: `${segHeight}%`,
                            backgroundColor: c,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Period label under bar */}
                  <span
                    className={cn(
                      "absolute -bottom-5 inset-x-0 text-center text-[10px] sm:text-xs font-mono text-muted-foreground truncate",
                      periodsForChart.length > 12 && idx % 2 === 1
                        ? "hidden sm:block"
                        : "block"
                    )}
                  >
                    {formatPeriodLabel(period.period, period.start, language)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Provider Breakdown List */}
      <div className="rounded-lg border bg-card/40 p-3 sm:p-5">
        <div className="divide-y divide-border/40">
          {providersList.map((p) => {
            const pct = (p.tokens.total / (totalTokens || 1)) * 100;
            const color = getProviderColor(p.provider);
            const isOpen = hoveredProvider === p.provider;
            const popoverId = `${uid}-provider-${p.provider}`;

            return (
              <div key={p.provider} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-describedby={isOpen ? popoverId : undefined}
                  className={cn(
                    "w-full text-left relative py-2.5 first:pt-0 last:pb-0 flex flex-col gap-1.5 -mx-2 px-2 rounded-md transition-all duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                    isOpen && "bg-muted/50",
                    dimFor(p.provider) && "opacity-50"
                  )}
                  onMouseEnter={() => setHoveredProvider(p.provider)}
                  onMouseLeave={() => setHoveredProvider(null)}
                  onFocus={() => setHoveredProvider(p.provider)}
                  onBlur={() => setHoveredProvider(null)}
                  onClick={() =>
                    setHoveredProvider(isOpen ? null : p.provider)
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                  {/* Left: Color dot, provider label, and top models badges on desktop */}
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span
                      className="size-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-foreground whitespace-nowrap shrink-0 min-w-28 sm:min-w-34">
                      {p.label}
                    </span>
                    <div className="hidden md:flex flex-wrap items-center gap-1.5 min-w-0">
                      <ProviderModelBadges
                        provider={p}
                        topModelsMap={topModelsMap}
                        labels={labels}
                        language={language}
                        size="md"
                      />
                    </div>
                  </div>

                  {/* Right: Bar, Percentage, Tokens, Cost */}
                  <div className="flex items-center gap-2 sm:gap-3 shrink-0 text-right">
                    <div className="hidden sm:block h-1.5 w-16 md:w-28 bg-muted rounded-full overflow-hidden shrink-0">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, Math.max(2, pct))}%`,
                          backgroundColor: color,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground font-mono w-10 sm:w-12 text-right">
                      {pct.toFixed(1)}%
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-medium w-16 sm:w-20 text-right">
                      {formatTokens(p.tokens.total, language)}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono whitespace-nowrap shrink-0 w-16 sm:w-24 min-w-16 sm:min-w-24 text-right">
                      ≈ {formatCost(p.cost_usd, language)}
                    </span>
                  </div>
                </div>

                {/* Mobile subrow: Top models and mini progress bar */}
                <div className="flex md:hidden items-center justify-between gap-2 pl-4.5">
                  <div className="flex flex-wrap items-center gap-1">
                    <ProviderModelBadges
                      provider={p}
                      topModelsMap={topModelsMap}
                      labels={labels}
                      language={language}
                      size="sm"
                    />
                  </div>
                  <div className="sm:hidden block h-1 w-16 bg-muted rounded-full overflow-hidden shrink-0">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, Math.max(2, pct))}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
                </button>
                {isOpen && (
                  <ProviderDetailPopover
                    id={popoverId}
                    provider={p}
                    topModelsMap={topModelsMap}
                    labels={labels}
                    language={language}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Footnote */}
      <div className="text-xs text-muted-foreground text-center sm:text-left leading-relaxed pt-1">
        {labels.generatedByKanjo} · {labels.costNote}
      </div>
    </Section>
  );
}

function TokenUsagePlaceholder() {
  const { labels } = useResumeLocale();
  return (
    <Section id="ai-usage" className="print:hidden space-y-6">
      <SectionHeading className="border-b-0 pb-0">
        {labels.aiUsage}
      </SectionHeading>
      <div className="min-h-[420px] rounded-lg border bg-card/40" />
    </Section>
  );
}

export function TokenUsage() {
  const [data, setData] = useState<TokenUsageData | null>(null);

  useEffect(() => {
    let active = true;
    import("@/data/token-usage-data").then((module) => {
      if (active) setData(module.tokenUsage);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!data) {
    return <TokenUsagePlaceholder />;
  }
  if (!Array.isArray(data.months) || data.months.length === 0) {
    return null;
  }
  return <TokenUsageContent data={data} />;
}
