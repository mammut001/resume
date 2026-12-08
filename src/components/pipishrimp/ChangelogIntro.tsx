"use client";

import { Container, Section } from "@/components/pipishrimp";
import { useLanguage } from "@/components/pipishrimp/LanguageContext";

export function ChangelogIntro() {
  const { t } = useLanguage();

  return (
    <Section variant="hero-muted">
      <Container>
        <h1 className="mb-4 text-4xl font-bold text-[var(--ps-text)] md:text-5xl">
          {t.changelog.title}
        </h1>
        <p className="max-w-2xl text-lg text-[var(--ps-muted)]">
          {t.changelog.subtitle}
        </p>
      </Container>
    </Section>
  );
}
