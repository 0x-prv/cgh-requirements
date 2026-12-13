"use client";

import { useEffect, useState } from "react";
import { type Requirement, ui } from "@/lib/content";
import { CompleteCard } from "./CompleteCard";
import { Header } from "./Header";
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
      <main className="mx-auto max-w-xl space-y-6 px-4 py-6">
        <section>
          <h1 className="text-3xl font-extrabold text-ink">{t(req.title)}</h1>
          <p className="mt-2 text-lg text-ink">{t(req.who)}</p>
        </section>

        {req.programs && (
          <section className="rounded-2xl border-2 border-line bg-white p-4">
            <h2 className="text-lg font-bold text-ink">{t(ui.programs)}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {req.programs.map((p) => (
                <li key={p} className="rounded-full bg-soft px-3 py-1 font-semibold text-brand-dark">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-muted">{t(ui.programsHint)}</p>
          </section>
        )}

        <section>
          <div className="flex items-end justify-between gap-2">
            <h2 className="text-2xl font-bold text-ink">{t(ui.docs)}</h2>
            <span className="shrink-0 rounded-full bg-brand px-3 py-1 font-bold text-white" aria-live="polite">
              {done} {t(ui.of)} {req.docs.length}
            </span>
          </div>
          <p className="mt-1 text-muted">{t(ui.docsHint)}</p>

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
                    className={`flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition-colors ${
                      isOn ? "border-ok bg-ok-soft" : "border-line bg-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-xl font-bold ${
                        isOn ? "border-ok bg-ok text-white" : "border-muted text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-muted">#{i + 1}</span>
                      <span className="block text-lg font-bold leading-snug text-ink">{d.name}</span>
                      {lang === "en"
                        ? d.printed && <span className="mt-1 block text-ink">{d.printed}</span>
                        : <span className="mt-1 block text-ink">{d.tl}</span>}
                      {d.firstFour && (
                        <span className="mt-2 inline-block rounded-lg bg-warn-soft px-2 py-0.5 text-sm font-bold text-warn">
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
              className="mt-3 min-h-12 w-full rounded-xl border-2 border-line font-semibold text-muted active:bg-soft"
            >
              {t(ui.reset)}
            </button>
          )}
        </section>

        {req.steps && (
          <section>
            <h2 className="text-2xl font-bold text-ink">{t(ui.steps)}</h2>
            <ol className="mt-4">
              {req.steps.map((s, i) => (
                <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < req.steps!.length - 1 && (
                    <span aria-hidden="true" className="absolute left-5 top-11 bottom-1 w-0.5 bg-line" />
                  )}
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-semibold uppercase tracking-wide text-muted">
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
          <section className="rounded-2xl bg-soft p-4">
            <h2 className="text-lg font-bold text-ink">{t(ui.slipTitle)}</h2>
            <p className="mt-1 text-ink">{t(ui.slipBody)}</p>
          </section>
        )}

        {req.notes?.map((n, i) => (
          <section key={i} className="rounded-2xl border-2 border-warn bg-warn-soft p-4">
            <h2 className="text-lg font-bold text-warn">{t(ui.note)}</h2>
            <p className="mt-1 text-lg font-semibold text-ink">{t(n)}</p>
          </section>
        ))}

        <p className="rounded-2xl bg-brand p-4 text-center text-lg font-semibold text-white">{t(ui.ask)}</p>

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
