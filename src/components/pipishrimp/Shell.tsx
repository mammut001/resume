import { Footer, Header } from "@/components/pipishrimp";
import { LanguageProvider } from "@/components/pipishrimp/LanguageContext";
import { getServerLanguage } from "@/components/pipishrimp/serverLanguage";
import { translations } from "@/components/pipishrimp/translations";

/**
 * Header, footer, and the scoped light theme for every PipiShrimp page.
 * The route-group root layout only supplies the document shell.
 */
export async function PipishrimpShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const language = await getServerLanguage();

  return (
    <LanguageProvider initialLanguage={language}>
      <div className="pipishrimp">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--ps-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          {translations[language].a11y.skip}
        </a>
        <div className="ps-shell">
          <Header />
          <main id="main" className="ps-main" tabIndex={-1}>
            {children}
          </main>
          <Footer language={language} />
        </div>
      </div>
    </LanguageProvider>
  );
}
