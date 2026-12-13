"use client";

import Link from "next/link";
import { ui } from "@/lib/content";
import { Header } from "./Header";
import { useSettings } from "./Providers";

export function Home() {
  const { t } = useSettings();
  const options = [
    { href: "/out-patient", title: "Out-patient", desc: t(ui.outDesc), icon: "🚶" },
    { href: "/in-patient", title: "In-patient", desc: t(ui.inDesc), icon: "🛏️" },
    { href: "/promissory-note", title: "Promissory Note", desc: t(ui.pnDesc), icon: "📝" },
  ];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 py-6">
        <h1 className="text-2xl font-bold text-ink">{t(ui.pick)}</h1>
        <ul className="mt-4 space-y-4">
          {options.map((o) => (
            <li key={o.href}>
              <Link
                href={o.href}
                className="flex min-h-24 items-center gap-4 rounded-2xl border-2 border-line bg-white p-4 shadow-sm active:scale-[0.99] active:bg-soft"
              >
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-soft text-3xl">
                  {o.icon}
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-bold text-ink">{o.title}</span>
                  <span className="block text-muted">{o.desc}</span>
                </span>
                <span aria-hidden="true" className="text-3xl text-brand">›</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-2xl bg-soft p-4 text-center font-medium text-ink">{t(ui.ask)}</p>
      </main>
    </>
  );
}
