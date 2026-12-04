import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "he" | "en";
const STORAGE_KEY = "site-lang";

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: (he: string, en: string) => string };
const LangContext = createContext<Ctx>({ lang: "he", setLang: () => {}, t: (he) => he });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("he");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "he") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback((he: string, en: string) => (lang === "en" ? en : he), [lang]);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
