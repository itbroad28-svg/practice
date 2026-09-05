"use client";

import { useState } from "react";
import { faqs } from "@/lib/faq";

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className="section-pad bg-[var(--bone)]">
      <div className="container-page max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">FAQ</p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            Questions before you book
          </h2>
        </div>

        <div className="mt-10 space-y-3" style={{ perspective: "var(--perspective)" }}>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.question}
                className="rise-in overflow-hidden rounded-[var(--r-card)] border border-[var(--line)] bg-white transition-all duration-500"
                style={
                  {
                    "--d": `${i * 60}ms`,
                    transform: isOpen ? "translateZ(var(--depth-2)) scale(1.015)" : "translateZ(0) scale(1)",
                    boxShadow: isOpen ? "var(--shadow-card-hover)" : "none",
                  } as React.CSSProperties
                }
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-[var(--pine-800)]">{item.question}</span>
                  <span
                    className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--pine-700)] text-white transition-transform duration-500"
                    style={{ transform: isOpen ? "rotate(135deg)" : "rotate(0deg)" }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-all duration-500"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--muted)]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
