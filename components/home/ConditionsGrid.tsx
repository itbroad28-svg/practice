"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { bodyGroups, conditions, type BodyGroup } from "@/lib/conditions";

const filters: (BodyGroup | "All")[] = ["All", ...bodyGroups];

export default function ConditionsGrid() {
  const [filter, setFilter] = useState<BodyGroup | "All">("All");
  const visible = filter === "All" ? conditions : conditions.filter((c) => c.group === filter);

  return (
    <section aria-label="Conditions we treat" className="section-pad bg-[var(--bone)]">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
            Conditions We Treat
          </p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            18 conditions, grouped by where it hurts
          </h2>
        </div>

        <div className="glass-panel mt-10 rounded-[var(--r-panel)] p-4 sm:p-8">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`nav-pill rounded-[var(--r-pill)] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  filter === f
                    ? "border-[var(--pine-700)] bg-[var(--pine-700)] text-white"
                    : "border-[var(--line-strong)] bg-white/60 text-[var(--pine-800)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((c) => (
                <motion.div
                  key={c.slug}
                  layout
                  initial={{ opacity: 0, rotateX: -90, rotateY: 20, scale: 0.8 }}
                  animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateX: 90, rotateY: -20, scale: 0.8 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformStyle: "preserve-3d", perspective: 800 }}
                  className="cursor-tilt cursor-spotlight rounded-[var(--r-card)] border border-[var(--line)] bg-white p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--clay-600)]">{c.group}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[var(--pine-800)]">{c.name}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{c.description}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
