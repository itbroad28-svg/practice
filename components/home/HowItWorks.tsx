"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, lerp } from "@/lib/motion-helpers";

const steps = [
  {
    n: "01",
    title: "Assess",
    body: "A 45–60 minute evaluation: your history, a physical exam, and the movement patterns behind your symptoms.",
  },
  {
    n: "02",
    title: "Explain",
    body: "A plain-language walkthrough of what we found — no jargon, and an honest estimate of what recovery will take.",
  },
  {
    n: "03",
    title: "Treat",
    body: "Hands-on manual therapy paired with the modality your assessment points to — never stacked for their own sake.",
  },
  {
    n: "04",
    title: "Recover",
    body: "A home program and a clear discharge plan, so progress holds long after your last session with us.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    if (!section || !media) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafPending = false;
    let rotate = 24;

    function update() {
      rafPending = false;
      const rect = section!.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp((vh - rect.top) / (rect.height + vh));
      const target = lerp(24, -24, progress);
      rotate = reduceMotion.matches ? target : lerp(rotate, target, 0.15);
      media!.style.transform = `perspective(var(--perspective-wide)) rotateY(${rotate.toFixed(2)}deg) scale(${(0.92 + progress * 0.08).toFixed(3)})`;
      if (Math.abs(rotate - target) > 0.05) requestTick();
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

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-hiw-step]"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-hiw-step")));
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-label="How it works" className="section-pad bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">How It Works</p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            From first visit to lasting recovery
          </h2>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:items-start">
          <div className="order-2 space-y-10 md:order-1">
            {steps.map((step, i) => (
              <div
                key={step.n}
                data-hiw-step={i}
                className="relative pl-14"
                style={{
                  transform: i % 2 === 1 ? "translateZ(var(--depth-1))" : undefined,
                }}
              >
                <span
                  className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-bold transition-all duration-500"
                  style={{
                    background: active === i ? "var(--pine-700)" : "var(--bone)",
                    color: active === i ? "#fff" : "var(--pine-700)",
                    transform: `translateZ(${8 + i * 6}px) scale(${active === i ? 1.1 : 1})`,
                    boxShadow: active === i ? "var(--shadow-card)" : "none",
                  }}
                >
                  {step.n}
                </span>
                <h3 className="font-display text-xl font-bold text-[var(--pine-800)]">{step.title}</h3>
                <p className="mt-2 text-[var(--muted)]">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="order-1 md:order-2 md:sticky md:top-32" style={{ perspective: "var(--perspective-wide)" }}>
            <div className="relative mx-auto aspect-square max-w-sm">
              <span
                className="absolute inset-4 rounded-full border-2 border-dashed border-[var(--clay-500)]/50"
                style={{ animation: "spin-slow 24s linear infinite" }}
                aria-hidden="true"
              />
              <div
                ref={mediaRef}
                className="absolute inset-10 overflow-hidden rounded-[var(--r-panel)] bg-gradient-to-br from-[var(--pine-700)] to-[var(--pine-900)] shadow-2xl will-change-transform"
              >
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center text-white">
                  <span className="font-display text-5xl font-black text-[var(--clay-300)]">
                    {steps[active].n}
                  </span>
                  <p className="font-display text-2xl font-bold">{steps[active].title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
