"use client";

import { useEffect, useRef } from "react";
import type { Requirement, Text } from "@/lib/content";
import { CheckIcon } from "./Icons";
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

// Small CSS-only burst around the check mark (hidden when reduced motion is on).
const CONFETTI = [
  { x: "-48px", y: "-30px", color: "#1b7a4b" },
  { x: "48px", y: "-30px", color: "#123f6d" },
  { x: "-56px", y: "10px", color: "#e0a526" },
  { x: "56px", y: "10px", color: "#1b7a4b" },
  { x: "-30px", y: "42px", color: "#123f6d" },
  { x: "30px", y: "42px", color: "#e0a526" },
  { x: "0px", y: "-52px", color: "#e0a526" },
  { x: "0px", y: "50px", color: "#1b7a4b" },
];

export function CompleteCard({ req, complete }: { req: Requirement; complete: boolean }) {
  const { t } = useSettings();
  const ref = useRef<HTMLElement>(null);
  const mountedAt = useRef(Date.now());

  // Scroll the card into view when the last document is ticked,
  // but not when the page opens with everything already ticked.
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
      className="fade-up mt-4 rounded-2xl border border-ok/50 bg-ok-soft p-5 text-center shadow-[0_2px_8px_rgba(16,32,48,0.06)]"
    >
      <div className="relative mx-auto h-14 w-14">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="confetti"
            style={{ background: c.color, "--x": c.x, "--y": c.y } as React.CSSProperties}
          />
        ))}
        <span
          aria-hidden="true"
          className="pop flex h-14 w-14 items-center justify-center rounded-full bg-ok text-white"
        >
          <CheckIcon className="h-8 w-8" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold leading-tight tracking-tight text-ink">{t(copy.title)}</p>
      <p className="mt-4 text-sm font-medium uppercase tracking-wider text-muted">{t(copy.where)}</p>
      <p className="text-3xl font-bold text-brand-dark">Window 3</p>
      <p className="mt-2 text-lg text-ink">
        {t(req.slug === "promissory-note" ? copy.bringPromissory : copy.bringSteps)}
      </p>
      <p className="mt-3 text-muted">{t(copy.caveat)}</p>
    </section>
  );
}
