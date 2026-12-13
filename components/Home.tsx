"use client";

import NextLink from "next/link";
import { ui } from "@/lib/content";
import { Header } from "./Header";
import { ChevronRight, DocumentIcon, InfoIcon, InPatientIcon, OutPatientIcon } from "./Icons";
import { useSettings } from "./Providers";

export function Home() {
  const { t } = useSettings();
  const options = [
    { href: "/out-patient", title: "Out-patient", desc: t(ui.outDesc), Icon: OutPatientIcon },
    { href: "/in-patient", title: "In-patient", desc: t(ui.inDesc), Icon: InPatientIcon },
    { href: "/promissory-note", title: "Promissory Note", desc: t(ui.pnDesc), Icon: DocumentIcon },
  ];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 py-6">
        <h1 className="fade-up text-xl font-semibold text-ink">{t(ui.pick)}</h1>
        <ul className="mt-4 space-y-3">
          {options.map(({ href, title, desc, Icon }, i) => (
            <li key={href} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <NextLink
                href={href}
                className="flex min-h-24 items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_2px_8px_rgba(16,32,48,0.06)] transition-transform active:scale-[0.98] active:bg-brand-soft"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-8 w-8" />
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-bold text-ink">{title}</span>
                  <span className="block text-muted">{desc}</span>
                </span>
                <ChevronRight className="h-6 w-6 shrink-0 text-brand" />
              </NextLink>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-line bg-white p-4 text-center font-medium text-ink">
          <InfoIcon className="h-5 w-5 shrink-0 text-brand" />
          {t(ui.ask)}
        </p>
      </main>
    </>
  );
}
