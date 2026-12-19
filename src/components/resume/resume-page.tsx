import { Header } from "@/components/resume/header";
import { Hero } from "@/components/resume/hero";
import { About } from "@/components/resume/about";
import { Experience } from "@/components/resume/experience";
import { Education } from "@/components/resume/education";
import { Coursework } from "@/components/resume/coursework";
import { Skills } from "@/components/resume/skills";
import { Projects } from "@/components/resume/projects";
import { Research } from "@/components/resume/research";
import { HeatmapLoader } from "@/components/resume/heatmap-loader";
import { TokenUsageSection } from "@/components/resume/token-usage-section";
import { PersonJsonLd } from "@/components/person-json-ld";
import { hasTokenUsage } from "@/data/token-usage-data";
import { createResumeLocale, type Lang } from "@/data/resume-locale";

export function ResumePage({ lang }: { lang: Lang }) {
  const { labels } = createResumeLocale(lang);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg focus:ring-2 focus:ring-ring"
      >
        {labels.skipToContent}
      </a>
      <main id="main-content" className="min-h-screen bg-background font-sans antialiased">
        <PersonJsonLd />
        <Header lang={lang} hasTokenUsage={hasTokenUsage} />
        <div className="relative mx-auto max-w-(--breakpoint-lg) px-4 pb-16 pt-6 md:px-16 md:pt-10 print:p-0">
          <div className="mx-auto w-full space-y-12 bg-background md:space-y-14 print:space-y-6">
            <Hero lang={lang} />
            <About lang={lang} />
            <Experience lang={lang} />
            <Projects lang={lang} />
            <Education lang={lang} />
            <Research lang={lang} />
            <Skills lang={lang} />
            <TokenUsageSection lang={lang} />
            <HeatmapLoader lang={lang} />
            <Coursework lang={lang} />
          </div>
        </div>
      </main>
    </>
  );
}
