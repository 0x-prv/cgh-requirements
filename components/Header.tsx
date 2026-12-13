"use client";

import NextLink from "next/link";
import { HOSPITAL, ui } from "@/lib/content";
import { ChevronLeft } from "./Icons";
import { useSettings } from "./Providers";

export function Header({ showBack = false }: { showBack?: boolean }) {
  const { lang, setLang, size, setSize, t } = useSettings();

  return (
    <header className="border-b-[3px] border-brand bg-white shadow-[0_1px_3px_rgba(16,32,48,0.06)]">
      <div className="mx-auto max-w-xl px-4 pt-3 pb-4">
        <div className="flex items-center justify-between gap-2">
          {showBack ? (
            <NextLink
              href="/"
              className="-ml-2 inline-flex min-h-12 items-center gap-1 rounded-xl px-2 text-lg font-semibold text-brand active:bg-brand-soft"
            >
              <ChevronLeft className="h-5 w-5" />
              {t(ui.back)}
            </NextLink>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSize(size === "large" ? "normal" : "large")}
              aria-pressed={size === "large"}
              aria-label={t(ui.textSize)}
              className="min-h-12 min-w-12 rounded-xl border border-line bg-white px-3 font-semibold text-brand active:bg-brand-soft"
            >
              {size === "large" ? "A-" : "A+"}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === "tl" ? "en" : "tl")}
              className="min-h-12 rounded-xl border border-line bg-white px-3 font-semibold text-brand active:bg-brand-soft"
            >
              {t(ui.langSwitch)}
            </button>
          </div>
        </div>
        <p className="mt-3 text-2xl font-bold leading-tight tracking-tight text-brand-dark">{HOSPITAL}</p>
        <p className="mt-1 text-muted">{t(ui.subtitle)}</p>
      </div>
    </header>
  );
}
