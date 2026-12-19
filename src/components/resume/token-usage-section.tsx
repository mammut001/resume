import { TokenUsageContent } from "@/components/resume/token-usage";
import { hasTokenUsage, tokenUsage } from "@/data/token-usage-data";
import type { Lang } from "@/data/resume-locale";

export function TokenUsageSection({ lang }: { lang: Lang }) {
  if (!hasTokenUsage) {
    return null;
  }

  return <TokenUsageContent data={tokenUsage} lang={lang} />;
}
