"use client";

import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import { Container, Section, SpecRows } from "@/components/pipishrimp";
import { githubRepoUrl } from "@/components/pipishrimp/siteConfig";

const STEP_PREFIX = /^\s*\d+\s*[.)]\s*/;

export function ArchitectureContent() {
  const { t } = useLanguage();
  const arch = t.architecture;

  const steps = arch.flow.steps.map((step) => ({
    title: step.title.replace(STEP_PREFIX, ""),
    description: step.description,
  }));

  return (
    <div className="ps-enter">
      <Section variant="hero">
        <Container>
          <p className="ps-label mb-4">{t.nav.architecture}</p>
          <h1 className="ps-h1 mb-5">{arch.title}</h1>
          <p className="ps-lead mb-6">{arch.subtitle}</p>
          <p className="max-w-3xl text-[var(--ps-muted)]">{arch.intro}</p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SpecRows items={arch.layers} />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="ps-h2 mb-2">{arch.flow.title}</h2>
          <p className="ps-lead mb-8">{arch.flow.description}</p>
          <SpecRows items={steps} />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="ps-h2 mb-2">{arch.security.title}</h2>
          <p className="ps-lead mb-8">{arch.security.description}</p>
          <ul className="ps-rows">
            {arch.security.items.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-t border-[var(--ps-border)] py-5"
              >
                <span aria-hidden="true" className="text-[var(--ps-ok)]">
                  ✓
                </span>
                <span className="max-w-3xl text-[var(--ps-muted)]">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="ps-panel flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="ps-h2 mb-2">{arch.openSource.title}</h2>
              <p className="max-w-xl text-[var(--ps-muted)]">
                {arch.openSource.description}
              </p>
            </div>
            <a
              href={githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ps-btn ps-btn-primary shrink-0"
            >
              {t.header.github}
            </a>
          </div>
        </Container>
      </Section>
    </div>
  );
}
