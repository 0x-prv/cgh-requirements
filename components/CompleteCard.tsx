"use client";

import { useEffect, useRef } from "react";
import type { Requirement, Text } from "@/lib/content";
import { useSettings } from "./Providers";

const copy = {
  title: {
    tl: "Congrats! Kumpleto na ang requirements mo.",
    en: "Congrats! Your requirements are complete.",
  },
  where: { tl: "Saan pupunta ngayon", en: "Where to go now" },
  bringSteps: {
    tl: "Dalhin lahat ng dokumento at sundan ang Hakbang 1 hanggang 3 sa ibaba.",
    en: "Bring all your documents and follow Steps 1 to 3 below.",
  },
  bringPromissory: {
    tl: "Dalhin lahat ng dokumento at itanong kung saan ito ipapasa. Aaprubahan pa ito ng Management.",
    en: "Bring all your documents and ask where to submit them. Management still has to approve it.",
  },
  caveat: {
    tl: "Ang Window 3 pa rin ang magsasabi kung may kulang o may hindi na kailangan.",
    en: "Window 3 will still tell you if anything is missing or not needed.",
  },
} satisfies Record<string, Text>;

export function CompleteCard({ req, complete }: { req: Requirement; complete: boolean }) {
  const { t } = useSettings();
  const ref = useRef<HTMLElement>(null);
  const mountedAt = useRef(Date.now());

  useEffect(() => {
    if (complete && Date.now() - mountedAt.current > 800) {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [complete]);

  if (!complete) return null;

  return (
    <section
      ref={ref}
      role="status"
      className="mt-4 rounded-2xl border-2 border-ok bg-ok-soft p-5 text-center"
    >
      <span
        aria-hidden="true"
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok text-4xl font-bold text-white"
      >
        &#10003;
      </span>
      <p className="mt-3 text-2xl font-extrabold leading-tight text-ink">{t(copy.title)}</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted">{t(copy.where)}</p>
      <p className="text-3xl font-extrabold text-brand-dark">Window 3</p>
      <p className="mt-2 text-lg text-ink">
        {t(req.slug === "promissory-note" ? copy.bringPromissory : copy.bringSteps)}
      </p>
      <p className="mt-3 text-muted">{t(copy.caveat)}</p>
    </section>
  );
}
