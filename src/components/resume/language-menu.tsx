import Link from "next/link";
import { Check, Languages } from "lucide-react";

import { DisclosureMenu } from "@/components/resume/disclosure-menu";
import type { Lang } from "@/data/resume-locale";

const LANGUAGE_OPTIONS: { value: Lang; label: string; htmlLang: string; href: string }[] = [
  { value: "english", label: "English", htmlLang: "en", href: "/" },
  { value: "french", label: "Français", htmlLang: "fr", href: "/fr" },
  { value: "chinese", label: "中文", htmlLang: "zh-CN", href: "/zh" },
];

export function LanguageMenu({ lang, label }: { lang: Lang; label: string }) {
  return (
    <DisclosureMenu
      label={label}
      className="relative"
      summaryClassName="flex size-10 cursor-pointer list-none items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      summary={<Languages className="size-4" aria-hidden="true" />}
    >
      <div className="absolute right-0 top-full z-50 mt-1 min-w-36 rounded-md border bg-popover p-1 text-popover-foreground shadow-md">
        {LANGUAGE_OPTIONS.map((option) => (
          <Link
            key={option.value}
            href={option.href}
            prefetch={false}
            lang={option.htmlLang}
            hrefLang={option.htmlLang}
            aria-current={option.value === lang ? "page" : undefined}
            className="flex items-center justify-between gap-4 rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            {option.label}
            {option.value === lang ? <Check className="size-4" aria-hidden="true" /> : null}
          </Link>
        ))}
      </div>
    </DisclosureMenu>
  );
}
