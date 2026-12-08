"use client";

import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import {
  Container,
  CopyCommand,
  Section,
  SpecRows,
  TerminalDemo,
} from "@/components/pipishrimp";
import {
  SITE_CONFIG,
  githubRepoUrl,
  githubReleasesUrl,
} from "@/components/pipishrimp/siteConfig";

export default function HomePage() {
  const { t } = useLanguage();

  const why = (["ai", "privacy", "fast"] as const).map((key) => ({
    title: t.about.features[key].title,
    description: t.about.features[key].description,
  }));

  return (
    <div className="ps-enter">
      <Section variant="hero">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-12">
            <div className="min-w-0">
              <p className="ps-label mb-5">
                {t.hero.version} {SITE_CONFIG.version} · {t.hero.platforms}
              </p>
              <h1 className="ps-h1 mb-5">{t.hero.title}</h1>
              <p className="ps-lead mb-8">{t.hero.description}</p>

              <div className="mb-6">
                <p className="mb-2 text-sm text-[var(--ps-dim)]">
                  {t.hero.brewLabel}
                </p>
                <CopyCommand command={SITE_CONFIG.brewCommand} />
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn ps-btn-primary"
                >
                  {t.hero.downloadCli}
                </a>
                <a
                  href={githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn"
                >
                  {t.header.github}
                </a>
              </div>
            </div>

            <TerminalDemo />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="ps-h2 mb-2">{t.home.whyTitle}</h2>
          <p className="ps-lead mb-10">{t.home.whySubtitle}</p>
          <SpecRows items={why} />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="ps-panel flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="ps-h2 mb-2">{t.home.ctaTitle}</h2>
              <p className="max-w-xl text-[var(--ps-muted)]">{t.home.ctaBody}</p>
            </div>
            <a
              href={githubReleasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ps-btn ps-btn-primary shrink-0"
            >
              {t.header.download}
            </a>
          </div>
        </Container>
      </Section>
    </div>
  );
}
