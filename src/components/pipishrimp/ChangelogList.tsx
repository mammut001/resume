"use client";

import { useState, useTransition, useMemo } from "react";
import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import {
  CHANGELOG_REVALIDATE_SECONDS,
  GITHUB_COMMITS_PAGE_URL,
  type ChangelogCommit,
  type ChangelogError,
  type ChangelogResult,
} from "@/components/pipishrimp/changelog";

interface ChangelogListProps {
  initialResult: ChangelogResult;
}

const LOCALE_TAG_MAP: Record<string, string> = {
  en: "en-US",
  fr: "fr-FR",
  zh: "zh-CN",
  ko: "ko-KR",
  vi: "vi-VN",
};

function formatDate(iso: string, locale: string) {
  const tag = LOCALE_TAG_MAP[locale] ?? "en-US";
  try {
    return new Date(iso).toLocaleDateString(tag, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function ErrorPanel({ reason }: { reason: ChangelogError }) {
  const { t } = useLanguage();
  return (
    <div role="alert" className="ps-panel">
      <p className="ps-label mb-3 text-[var(--ps-accent)]">
        {t.changelog.errorTitle}
      </p>
      <p className="mb-6 max-w-2xl text-[var(--ps-muted)]">
        {reason === "rate-limited"
          ? t.changelog.errorRateLimited
          : reason === "timeout"
            ? t.changelog.errorTimeout
            : reason === "network"
              ? t.changelog.errorNetwork
              : t.changelog.errorGeneric}
      </p>
      <a
        href={GITHUB_COMMITS_PAGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="ps-btn ps-btn-primary"
      >
        {t.changelog.viewOnGithub} →
      </a>
    </div>
  );
}

function EmptyPanel() {
  const { t } = useLanguage();
  return (
    <div className="ps-panel">
      <p className="text-[var(--ps-muted)]">{t.changelog.empty}</p>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div className="ps-log-row">
      <div className="ps-log-meta">
        <span className="ps-skeleton h-4 w-16" />
        <span className="ps-skeleton h-4 w-24" />
      </div>
      <div>
        <span className="ps-skeleton block h-4 w-3/4" />
        <span className="ps-skeleton mt-3 block h-3 w-1/2" />
      </div>
    </div>
  );
}

export function ChangelogSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div
      className="ps-log"
      role="status"
      aria-live="polite"
      aria-label="Loading commits"
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}

function CommitRow({
  commit,
  locale,
  viewOnGithubLabel,
}: {
  commit: ChangelogCommit;
  locale: string;
  viewOnGithubLabel: string;
}) {
  return (
    <article className="ps-log-row">
      <div className="ps-log-meta">
        <code className="ps-log-sha">{commit.sha.slice(0, 7)}</code>
        <time dateTime={commit.date}>{formatDate(commit.date, locale)}</time>
      </div>

      <div>
        <p className="ps-log-title">{commit.messageTitle}</p>
        {commit.messageBody && (
          <p className="ps-log-body">{commit.messageBody}</p>
        )}
        <p className="ps-log-foot">
          <span>{commit.author.name}</span>
          <span aria-hidden="true">·</span>
          <a
            href={commit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-link"
          >
            {viewOnGithubLabel}
          </a>
        </p>
      </div>
    </article>
  );
}

export function ChangelogList({ initialResult }: ChangelogListProps) {
  const { t, language } = useLanguage();
  const [result, setResult] = useState<ChangelogResult>(initialResult);
  const [isPending, startTransition] = useTransition();

  const lastUpdated = useMemo(() => {
    if (result.status === "ok" && result.commits[0]) {
      return result.commits[0].date;
    }
    return null;
  }, [result]);

  const handleRetry = () => {
    startTransition(async () => {
      try {
        const res = await fetch("/pipishrimp/api/changelog", {
          cache: "no-store",
        });
        if (!res.ok) {
          // Preserve the structured error reason returned by the
          // server route so the UI can show the right message
          // (rate-limited vs timeout vs network vs upstream). Fall
          // back to "upstream" only if the body is missing or
          // malformed.
          try {
            const body = (await res.json()) as {
              reason?: ChangelogError;
            };
            const reason: ChangelogError =
              body.reason && typeof body.reason === "string"
                ? body.reason
                : "upstream";
            setResult({ status: "error", reason });
          } catch {
            setResult({ status: "error", reason: "upstream" });
          }
          return;
        }
        const data = (await res.json()) as ChangelogResult;
        setResult(data);
      } catch {
        setResult({ status: "error", reason: "network" });
      }
    });
  };

  // While a manual retry is in-flight, swap the existing list out for
  // a skeleton so the user has clear feedback that something is
  // happening. The retry button itself is disabled during this
  // window so they cannot double-fire it.
  if (isPending) {
    return (
      <div data-testid="changelog-list" aria-busy="true">
        <ChangelogSkeleton count={5} />
      </div>
    );
  }

  return (
    <div data-testid="changelog-list">
      {result.status === "ok" && result.commits.length > 0 && (
        <>
          <ul className="ps-log">
            {result.commits.map((commit) => (
              <li key={commit.sha}>
                <CommitRow
                  commit={commit}
                  locale={language}
                  viewOnGithubLabel={t.changelog.viewOnGithub}
                />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-[var(--ps-dim)]">
            {t.changelog.cacheHint.replace(
              "{seconds}",
              String(CHANGELOG_REVALIDATE_SECONDS / 60)
            )}
          </p>
        </>
      )}

      {(result.status === "ok" && result.commits.length === 0) ||
      result.status === "empty" ? (
        <EmptyPanel />
      ) : null}

      {result.status === "error" && (
        <div className="space-y-4">
          <ErrorPanel reason={result.reason} />
          <button
            type="button"
            onClick={handleRetry}
            disabled={isPending}
            className="ps-btn disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t.changelog.retry}
          </button>
        </div>
      )}

      {lastUpdated && result.status === "ok" && (
        <p className="sr-only" aria-live="polite">
          {`Loaded ${result.commits.length} commits, latest from ${lastUpdated}`}
        </p>
      )}
    </div>
  );
}
