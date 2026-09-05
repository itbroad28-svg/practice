"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services as fallbackServices, type Service } from "@/lib/services";

export default function ServiceTileGrid({ services = fallbackServices }: { services?: Service[] }) {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <button
            key={s.slug}
            id={s.slug}
            onClick={() => setActive(s)}
            className="cursor-tilt cursor-spotlight float-on-hover scroll-mt-32 rounded-[var(--r-card)] border border-[var(--line)] bg-white p-6 text-left"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span
              className="font-display text-4xl font-black text-[var(--clay-300)]"
              style={{ transform: "translateZ(var(--depth-1))" }}
            >
              {String(s.order).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-[var(--pine-800)]">{s.name}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{s.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.forConditions.slice(0, 3).map((c) => (
                <span key={c} className="rounded-[var(--r-pill)] bg-[var(--bone)] px-2.5 py-1 text-[11px] font-medium text-[var(--pine-800)]">
                  {c}
                </span>
              ))}
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--clay-600)]">
              Quick look
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--pine-900)]/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="glass-panel max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[var(--r-panel)] p-8"
              style={{ background: "rgba(250, 247, 241, 0.97)" }}
              initial={{ opacity: 0, scale: 0.9, rotateX: -12 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-[var(--pine-800)]">{active.name}</h3>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bone)] text-[var(--pine-800)]"
                >
                  &times;
                </button>
              </div>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">{active.description}</p>
              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-[var(--clay-600)]">
                Commonly used for
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.forConditions.map((c) => (
                  <span key={c} className="rounded-[var(--r-pill)] bg-white px-3 py-1 text-xs font-medium text-[var(--pine-800)] shadow-sm">
                    {c}
                  </span>
                ))}
              </div>
              <a
                href={`/contact?service=${active.slug}`}
                className="magnetic mt-6 inline-flex items-center justify-center rounded-[var(--r-pill)] bg-[var(--pine-600)] px-6 py-3 text-sm font-semibold text-white"
              >
                Book this service
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
