import dynamic from "next/dynamic";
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
import { PersonJsonLd } from "@/components/person-json-ld";
import { hasTokenUsage } from "@/data/token-usage-data";

const TokenUsage = dynamic(() =>
  import("@/components/resume/token-usage").then((m) => m.TokenUsage)
);

export function ResumePage({ pinnedLanguage = false }: { pinnedLanguage?: boolean }) {
  return (
    <main id="main-content" className="min-h-screen bg-background font-sans antialiased">
      <PersonJsonLd />
      <Header hasTokenUsage={hasTokenUsage} pinnedLanguage={pinnedLanguage} />
      <div className="relative mx-auto max-w-(--breakpoint-lg) px-4 pb-16 pt-6 md:px-16 md:pt-10 print:p-0">
        <div className="mx-auto w-full space-y-12 bg-background md:space-y-14 print:space-y-6">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Research />
          <Skills />
          {hasTokenUsage ? <TokenUsage /> : null}
          <HeatmapLoader />
          <Coursework />
        </div>
      </div>
    </main>
  );
}
