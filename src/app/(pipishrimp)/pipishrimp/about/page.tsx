"use client";

import { useLanguage } from "@/components/pipishrimp/LanguageContext";
import { Container, Section, SpecRows } from "@/components/pipishrimp";

const techs = [
  "Rust",
  "pipishrimp CLI",
  "Tauri 2",
  "React",
  "TypeScript",
  "SQLite",
  "MCP",
];

export default function AboutPage() {
  const { t } = useLanguage();

  const keyFeatures = (["ai", "privacy", "fast"] as const).map((key) => ({
    title: t.about.features[key].title,
    description: t.about.features[key].description,
  }));

  return (
    <div className="ps-enter">
      <Section variant="hero">
        <Container>
          <p className="ps-label mb-4">{t.nav.about}</p>
          <h1 className="ps-h1 mb-5">{t.about.title}</h1>
          <p className="ps-lead">{t.about.description}</p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="ps-h2 mb-8">{t.about.features.title}</h2>
          <SpecRows items={keyFeatures} />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="ps-h2 mb-8">{t.about.thanks.title}</h2>
          <SpecRows
            items={[
              {
                title: "LobsterAI · Alibaba",
                description: (
                  <>
                    {t.about.thanks.lobsterai.description}{" "}
                    <a
                      href="https://github.com/alibaba/page-agent"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ps-accent)] hover:underline"
                    >
                      {t.about.thanks.github}
                    </a>
                  </>
                ),
              },
              {
                title: `MiniMax · ${t.about.thanks.sponsor.badge}`,
                description: (
                  <>
                    {t.about.thanks.minimax.description}{" "}
                    <a
                      href="https://www.minimax.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ps-accent)] hover:underline"
                    >
                      {t.about.thanks.visitWebsite}
                    </a>
                  </>
                ),
              },
            ]}
          />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="ps-h2 mb-6">Built with</h2>
          <ul className="flex flex-wrap gap-2">
            {techs.map((tech) => (
              <li key={tech} className="ps-tag">
                {tech}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </div>
  );
}
