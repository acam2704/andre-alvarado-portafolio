"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "es";

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setState] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "es") setState("es");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    setState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

/* t("English", "Español") */
export function useLang() {
  const { lang, setLang } = useContext(LanguageContext);
  const t = (en: string, es: string) => (lang === "es" ? es : en);
  return { lang, setLang, t };
}

export function LanguageSwitch() {
  const { lang, setLang } = useLang();

  return (
    <button
      type="button"
      className={`lang-switch ${lang}`}
      onClick={() => setLang(lang === "en" ? "es" : "en")}
      aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}
    >
      <span className="lang-thumb" />
      <span className={lang === "en" ? "on" : ""}>EN</span>
      <span className={lang === "es" ? "on" : ""}>ES</span>
    </button>
  );
}
