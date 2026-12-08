import Link from "next/link";
import "@/app/globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <title>Page not found — Payton Pei</title>
      <body className="bg-background font-sans text-foreground antialiased">
        <main className="mx-auto w-full max-w-[720px] px-4 py-8 sm:px-6 sm:py-12">
          <div className="space-y-2 border-b border-border/60 pb-8">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Page not found
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              The page you are looking for does not exist or has been moved.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-8">
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              Back to home
            </Link>
            <Link
              href="/posts"
              className="inline-flex h-9 items-center justify-center rounded-md border border-input px-4 text-sm font-medium"
            >
              Read the blog
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
