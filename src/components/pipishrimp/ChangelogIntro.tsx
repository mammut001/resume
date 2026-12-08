"use client";

import { Container, Section } from "@/components/pipishrimp";
import { useLanguage } from "@/components/pipishrimp/LanguageContext";

export function ChangelogIntro() {
  const { t } = useLanguage();

  return (
    <Section variant="hero">
      <Container>
        <p className="ps-label mb-4">{t.nav.changelog}</p>
        <h1 className="ps-h1 mb-5">{t.changelog.title}</h1>
        <p className="ps-lead">{t.changelog.subtitle}</p>
      </Container>
    </Section>
  );
}
