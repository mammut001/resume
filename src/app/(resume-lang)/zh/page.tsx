import { ResumeLanguageProvider } from "@/components/resume/language-context";
import { ResumePage } from "@/components/resume/resume-page";

export default function Page() {
  return (
    <ResumeLanguageProvider lang="chinese">
      <ResumePage pinnedLanguage />
    </ResumeLanguageProvider>
  );
}
