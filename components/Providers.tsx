"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lang, Text } from "@/lib/content";

type Size = "normal" | "large";
type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  size: Size;
  setSize: (s: Size) => void;
  t: (x: Text) => string;
};

const SettingsContext = createContext<Ctx | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("tl");
  const [size, setSizeState] = useState<Size>("normal");

  useEffect(() => {
    const l = localStorage.getItem("cgh-lang");
    if (l === "tl" || l === "en") setLangState(l);
    const s = localStorage.getItem("cgh-size");
    if (s === "normal" || s === "large") setSizeState(s);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "tl" ? "fil" : "en";
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.size = size;
  }, [size]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("cgh-lang", l);
  };
  const setSize = (s: Size) => {
    setSizeState(s);
    localStorage.setItem("cgh-size", s);
  };

  return (
    <SettingsContext.Provider value={{ lang, setLang, size, setSize, t: (x) => x[lang] }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <Providers>");
  return ctx;
}
