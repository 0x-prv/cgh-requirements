"use client";

import Link from "next/link";
import { HOSPITAL, ui } from "@/lib/content";
import { useSettings } from "./Providers";

export function Header({ showBack = false }: { showBack?: boolean }) {
  const { lang, setLang, size, setSize, t } = useSettings();

  return (
    <header className="bg-brand text-white">
      <div className="mx-auto max-w-xl px-4 pt-3 pb-4">
        <div className="flex items-center justify-between gap-2">
          {showBack ? (
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-1 rounded-xl px-2 -ml-2 text-lg font-semibold active:bg-white/15"
            >
              <span aria-hidden="true" className="text-2xl leading-none">‹</span>
              {t(ui.back)}
            </Link>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSize(size === "large" ? "normal" : "large")}
              aria-pressed={size === "large"}
              aria-label={t(ui.textSize)}
              className="min-h-12 min-w-12 rounded-xl border-2 border-white/60 px-3 font-bold active:bg-white/15"
            >
              {size === "large" ? "A−" : "A+"}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === "tl" ? "en" : "tl")}
              className="min-h-12 rounded-xl border-2 border-white/60 px-3 font-semibold active:bg-white/15"
            >
              {t(ui.langSwitch)}
            </button>
          </div>
        </div>
        <p className="mt-2 text-2xl font-extrabold leading-tight">{HOSPITAL}</p>
        <p className="mt-1 text-white/90">{t(ui.subtitle)}</p>
      </div>
    </header>
  );
}
