import { create } from "zustand";

export type Lang = "english" | "french" | "chinese";

type LanguageState = {
  name: Lang;
  updateLang: (lang: Lang) => void;
};

// The language lives in the URL for crawlers; this store only carries the
// client-side value on the English page, where the browser preference wins.
export const useLanguageStore = create<LanguageState>()((set) => ({
  name: "english",
  updateLang: (lang: Lang) => set({ name: lang }),
}));
