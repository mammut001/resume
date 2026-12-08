"use client";

import { createContext, useContext, useEffect } from "react";
import { useLanguageStore, type Lang } from "@/store/useLanguageStore";

const ResumeLanguageContext = createContext<Lang | null>(null);

/** Pins the language for a route so the server can render it. */
export function ResumeLanguageProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const updateLang = useLanguageStore((state) => state.updateLang);

  useEffect(() => {
    updateLang(lang);
  }, [lang, updateLang]);

  return (
    <ResumeLanguageContext.Provider value={lang}>
      {children}
    </ResumeLanguageContext.Provider>
  );
}

export function useResumeLanguage(): Lang {
  const pinned = useContext(ResumeLanguageContext);
  const stored = useLanguageStore((state) => state.name);
  return pinned ?? stored;
}
