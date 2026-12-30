"use client";

import { useEffect, type ReactNode } from "react";

const STORAGE_KEY = "kj-lang";

type Lang = "en" | "zh";

function preferredLang(): Lang {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; the browser language still applies.
  }
  if (saved === "en" || saved === "zh") return saved;
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

// The same choice as preferredLang(), run while the HTML is parsed so the page never flashes the other language.
const INIT_SCRIPT = `(function(){var l;try{l=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(l!=="en"&&l!=="zh")l=navigator.language.toLowerCase().indexOf("zh")===0?"zh":"en";document.documentElement.dataset.kjLang=l})()`;

/** Goes first inside .kj-root. Without JavaScript the page stays in English. */
export function LanguageScript() {
  return <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />;
}

/** Text in both languages; kanjo.css hides the one that <html data-kj-lang> does not name. */
export function T({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  return (
    <>
      <span className="kj-en">{en}</span>
      <span className="kj-zh" lang="zh-CN">
        {zh}
      </span>
    </>
  );
}

export function LanguageToggle() {
  // The inline script does not run when the page is reached by client-side navigation.
  useEffect(() => {
    document.documentElement.dataset.kjLang ??= preferredLang();
  }, []);

  const toggle = () => {
    const next: Lang = document.documentElement.dataset.kjLang === "zh" ? "en" : "zh";
    document.documentElement.dataset.kjLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice then lasts until the page is reloaded.
    }
  };

  return (
    <button type="button" className="kj-lang-btn" onClick={toggle}>
      <span className="kj-en" lang="zh-CN">
        中文
      </span>
      <span className="kj-zh" lang="en">
        English
      </span>
    </button>
  );
}
