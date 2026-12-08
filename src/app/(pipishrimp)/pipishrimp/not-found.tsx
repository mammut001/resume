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
      <Section variant="hero">
        <Container>
          <p className="ps-label mb-4">404</p>
          <h1 className="ps-h1 mb-5">{t.title}</h1>
          <p className="ps-lead">{t.description}</p>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="flex flex-wrap gap-3">
            <Link href={PAGE_PATH} className="ps-btn ps-btn-primary">
              {t.goHome}
            </Link>
            <Link href={`${PAGE_PATH}/features`} className="ps-btn">
              {t.seeFeatures}
            </Link>
            <Link href={`${PAGE_PATH}/changelog`} className="ps-btn">
              {t.readChangelog}
            </Link>
            <a
              href={githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ps-btn"
            >
              {t.openGithub} →
            </a>
          </div>
        </Container>
      </Section>
    </div>
  );
}
