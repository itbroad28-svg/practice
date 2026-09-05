"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { treatmentGallery } from "@/lib/treatments";
import { clamp, lerp } from "@/lib/motion-helpers";

export default function TreatmentsShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const smoothed = useRef<number[]>(treatmentGallery.map(() => 0));

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafPending = false;
    let lastActive = 0;

    function update() {
      rafPending = false;
      const vh = window.innerHeight;
      let bestIndex = 0;
      let bestAmount = -1;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const normalized = clamp((center - vh / 2) / vh, -1, 1);
        const targetAmount = clamp(1 - Math.abs(normalized) * 1.15);

        smoothed.current[i] = reduceMotion.matches
          ? targetAmount
          : lerp(smoothed.current[i], targetAmount, 0.18);
        const amount = smoothed.current[i];

        if (amount > bestAmount) {
          bestAmount = amount;
          bestIndex = i;
        }

        const dir = i % 2 === 0 ? 1 : -1;
        const xOffset = normalized * dir * 70;
        const scale = lerp(0.82, 1, amount);
        const opacity = clamp(amount * 1.3);
        const blur = (1 - amount) * 6;

        el.style.setProperty("--chapter-opacity", opacity.toFixed(3));
        el.style.transform = `translateX(calc(${xOffset}px + (var(--_cursor-x, 50%) - 50%) * 0.5)) translateY(calc((var(--_cursor-y, 50%) - 50%) * 0.3)) scale(${scale.toFixed(3)})`;
        el.style.filter = `blur(${blur.toFixed(2)}px)`;
      });

      if (bestIndex !== lastActive) {
        lastActive = bestIndex;
        setActiveIndex(bestIndex);
      }

      requestTick();
    }

    function requestTick() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    requestTick();

    return () => {
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
    };
  }, []);

  return (
    <section aria-label="Treatments" className="relative bg-[var(--pine-900)] py-24">
      <div className="container-page text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-300)]">
          The DocFit Toolkit
        </p>
        <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-white">
          20 treatment modalities, one plan
        </h2>
      </div>

      {/* HUD */}
      <div className="pointer-events-none sticky top-1/2 z-20 mx-auto flex max-w-7xl -translate-y-1/2 justify-between px-6">
        <div className="hidden flex-col items-center gap-3 md:flex">
          <span className="h-24 w-px bg-white/15" />
          <span
            className="h-2 w-2 rounded-full bg-[var(--clay-500)] transition-transform"
            style={{ transform: `translateY(${activeIndex * 0}px)` }}
          />
          <span className="h-24 w-px bg-white/15" />
        </div>
        <div className="glass-panel-dark hidden rounded-[var(--r-card)] px-4 py-2 font-display text-sm text-white md:block">
          <span className="text-[var(--clay-300)]">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="text-white/40"> / {treatmentGallery.length}</span>
        </div>
      </div>

      <div ref={containerRef} className="relative mt-4">
        {treatmentGallery.map((t, i) => (
          <div
            key={t.slug}
            className="flex h-[90vh] items-center justify-center px-6"
            style={{ perspective: "var(--perspective-wide)" }}
          >
            <div
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="grid w-full max-w-4xl items-center gap-8 will-change-transform md:grid-cols-2"
              style={{ opacity: "var(--chapter-opacity, 0.3)" }}
            >
              <div className={`relative aspect-[4/3] overflow-hidden rounded-[var(--r-panel)] shadow-2xl ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <Image src={t.image} alt={t.name} fill sizes="(max-width: 768px) 90vw, 480px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--pine-900)]/60 via-transparent to-transparent" />
              </div>
              <div>
                <span className="font-display text-sm font-bold text-[var(--clay-500)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-3xl font-bold text-white">{t.name}</h3>
                <p className="mt-3 text-white/70">{t.tagline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
