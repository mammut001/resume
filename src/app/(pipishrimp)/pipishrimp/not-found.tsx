import Link from "next/link";
import { Container, Section } from "@/components/pipishrimp";
import { PAGE_PATH, githubRepoUrl } from "@/components/pipishrimp/siteConfig";
import { translations } from "@/components/pipishrimp/translations";
import { getServerLanguage } from "@/components/pipishrimp/serverLanguage";

/**
 * 404 page.
 *
 * Server component that reads the visitor's saved language from
 * the cookie (via `getServerLanguage`) so the message matches the
 * rest of the site. Renders with the same shell as the rest of the
 * site (Header + Footer via the root layout, ps-shell spacing).
 */
export default async function NotFound() {
  const language = await getServerLanguage();
  const t = translations[language].notFound;

  return (
    <div className="ps-enter">
      <Section variant="hero-muted">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--ps-accent)]">
            404
          </p>
          <h1 className="mb-4 text-4xl font-bold text-[var(--ps-text)] md:text-5xl">
            {t.title}
          </h1>
          <p className="max-w-2xl text-lg text-[var(--ps-muted)]">
            {t.description}
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap gap-3">
            <Link
              href={PAGE_PATH}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ps-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ps-accent-hover)]"
            >
              {t.goHome}
            </Link>
            <Link
              href={`${PAGE_PATH}/features`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ps-text)] transition-colors hover:border-[var(--ps-accent)] hover:text-[var(--ps-accent)]"
            >
              {t.seeFeatures}
            </Link>
            <Link
              href={`${PAGE_PATH}/changelog`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ps-text)] transition-colors hover:border-[var(--ps-accent)] hover:text-[var(--ps-accent)]"
            >
              {t.readChangelog}
            </Link>
            <a
              href={githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ps-text)] transition-colors hover:border-[var(--ps-accent)] hover:text-[var(--ps-accent)]"
            >
              {t.openGithub} →
            </a>
          </div>
        </Container>
      </Section>
    </div>
  );
}
