"use client";

import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import { Container, Section, SpecRows } from "@/components/pipishrimp";
import { githubReleasesUrl } from "@/components/pipishrimp/siteConfig";

export default function FeaturesPage() {
  const { t } = useLanguage();

  return (
    <div className="ps-enter">
      <Section variant="hero">
        <Container>
          <p className="ps-label mb-4">{t.nav.features}</p>
          <h1 className="ps-h1 mb-5">{t.features.title}</h1>
          <p className="ps-lead">{t.features.subtitle}</p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SpecRows items={t.features.list} />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="ps-panel flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="ps-h2 mb-2">{t.featuresCta.title}</h2>
              <p className="max-w-xl text-[var(--ps-muted)]">{t.featuresCta.body}</p>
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
