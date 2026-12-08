import { Container } from "./Container";
import { githubRepoUrl } from "@/components/pipishrimp/siteConfig";
import { translations, type Language } from "@/components/pipishrimp/translations";

const GITHUB_URL = githubRepoUrl;

interface FooterProps {
  /** Active language, used to pick the right translation. */
  language: Language;
}

/** Site footer: a single hairline with the links that matter. */
export function Footer({ language }: FooterProps) {
  const copyright = translations[language].footer.copyright;
  const currentYear = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-[var(--ps-border)]">
      <Container className="flex flex-col gap-3 py-8 text-sm text-[var(--ps-dim)] md:flex-row md:items-center md:justify-between">
        <p>
          © {currentYear} PipiShrimp · {copyright}
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://cv.paytonpei.top"
            className="transition-colors hover:text-[var(--ps-text)]"
          >
            cv.paytonpei.top
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--ps-text)]"
          >
            GitHub
          </a>
        </div>
      </Container>
    </footer>
  );
}
