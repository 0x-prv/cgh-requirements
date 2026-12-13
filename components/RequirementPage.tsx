"use client";

import { useEffect, useState } from "react";
import { type Requirement, ui } from "@/lib/content";
import { CompleteCard } from "./CompleteCard";
import { Header } from "./Header";
import { CheckIcon, InfoIcon } from "./Icons";
import { useSettings } from "./Providers";

export function RequirementPage({ req }: { req: Requirement }) {
  const { lang, t } = useSettings();
  const storageKey = `cgh-checked-${req.slug}`;
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) setChecked(saved.filter((x) => typeof x === "string"));
    } catch {
      /* ignore bad saved data */
    }
  }, [storageKey]);

  const save = (next: string[]) => {
    setChecked(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };
  const toggle = (id: string) =>
    save(checked.includes(id) ? checked.filter((x) => x !== id) : [...checked, id]);

  const done = req.docs.filter((d) => checked.includes(d.id)).length;
  const hasReferralSlip = req.slug !== "promissory-note";

  return (
    <>
      <Header showBack />
      <main className="fade-up mx-auto max-w-xl space-y-7 px-4 py-6">
        <section>
          <h1 className="text-3xl font-bold tracking-tight text-brand-dark">{t(req.title)}</h1>
          <p className="mt-2 text-lg text-ink">{t(req.who)}</p>
        </section>

        {req.programs && (
          <section className="rounded-2xl border border-line bg-white p-4">
            <h2 className="text-base font-semibold text-ink">{t(ui.programs)}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {req.programs.map((p) => (
                <li
                  key={p}
                  className="rounded-lg border border-brand/15 bg-brand-soft px-3 py-1 text-sm font-semibold tracking-wide text-brand"
                >
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-muted">{t(ui.programsHint)}</p>
          </section>
        )}

        <section>
          <div className="flex items-end justify-between gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-ink">{t(ui.docs)}</h2>
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${
                done === req.docs.length ? "bg-ok text-white" : "bg-brand-soft text-brand"
              }`}
              aria-live="polite"
            >
              {done} {t(ui.of)} {req.docs.length}
            </span>
          </div>
          <p className="mt-1 text-muted">{t(ui.docsHint)}</p>
          <div
            className="mt-3 h-2.5 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={req.docs.length}
            aria-valuenow={done}
          >
            <div
              className={`h-full rounded-full transition-[width] duration-500 ease-out ${
                done === req.docs.length ? "bg-ok" : "bg-brand"
              }`}
              style={{ width: `${(done / req.docs.length) * 100}%` }}
            />
          </div>

          <ol className="mt-4 space-y-3">
            {req.docs.map((d, i) => {
              const isOn = checked.includes(d.id);
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isOn}
                    onClick={() => toggle(d.id)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left shadow-[0_2px_8px_rgba(16,32,48,0.05)] transition-colors active:scale-[0.99] ${
                      isOn ? "border-ok/50 bg-ok-soft" : "border-line bg-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 ${
                        isOn ? "pop border-ok bg-ok text-white" : "border-[#9aa6b5] bg-white text-transparent"
                      }`}
                    >
                      <CheckIcon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-muted">{i + 1}</span>
                      <span className="block text-lg font-semibold leading-snug text-ink">{d.name}</span>
                      {lang === "en"
                        ? d.printed && <span className="mt-1 block text-muted">{d.printed}</span>
                        : <span className="mt-1 block text-muted">{d.tl}</span>}
                      {d.firstFour && (
                        <span className="mt-2 inline-block rounded-md bg-brand-soft px-2 py-0.5 text-sm font-semibold text-brand">
                          {t(ui.firstFour)}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <CompleteCard req={req} complete={done === req.docs.length} />
          {done > 0 && (
            <button
              type="button"
              onClick={() => save([])}
              className="mt-3 min-h-12 w-full rounded-xl border border-line bg-white font-medium text-muted active:bg-soft"
            >
              {t(ui.reset)}
            </button>
          )}
        </section>

        {req.steps && (
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-ink">{t(ui.steps)}</h2>
            <ol className="mt-4 rounded-2xl border border-line bg-white p-4">
              {req.steps.map((s, i) => (
                <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < req.steps!.length - 1 && (
                    <span aria-hidden="true" className="absolute top-11 bottom-1 left-5 w-px bg-line" />
                  )}
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="flex-1 pt-0.5">
                    <p className="text-sm font-medium uppercase tracking-wider text-muted">
                      {t(ui.step)} {i + 1}
                    </p>
                    <p className="text-xl font-bold text-brand-dark">{s.place}</p>
                    <p className="mt-1 text-lg text-ink">{t(s.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {hasReferralSlip && (
          <section className="rounded-2xl border border-line bg-soft p-4">
            <h2 className="text-lg font-semibold text-ink">{t(ui.slipTitle)}</h2>
            <p className="mt-1 text-ink">{t(ui.slipBody)}</p>
          </section>
        )}

        {req.notes?.map((n, i) => (
          <section key={i} className="rounded-2xl border border-warn/40 bg-warn-soft p-4">
            <h2 className="text-lg font-semibold text-warn">{t(ui.note)}</h2>
            <p className="mt-1 text-lg font-medium text-ink">{t(n)}</p>
          </section>
        ))}

        <p className="flex items-center justify-center gap-2 rounded-2xl bg-brand p-4 text-center text-lg font-semibold text-white">
          <InfoIcon className="h-5 w-5 shrink-0" />
          {t(ui.ask)}
        </p>

        <footer className="pb-6 text-center text-sm text-muted">
          <p>{req.printedTitle}</p>
          <p>
            {t(ui.basedOn)} {req.form}
          </p>
        </footer>
      </main>
    </>
  );
}
