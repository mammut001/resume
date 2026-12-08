"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function RouteError({
  error,
  reset,
  homeHref = "/",
}: {
  error: Error & { digest?: string };
  reset: () => void;
  homeHref?: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-[720px] px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2 border-b border-border/60 pb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          An unexpected error occurred while rendering this page.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 pt-8">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Try again
        </button>
        <Link
          href={homeHref}
          className="inline-flex h-9 items-center justify-center rounded-md border border-input px-4 text-sm font-medium"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
