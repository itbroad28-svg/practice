"use client";

import { useEffect, useRef, useState } from "react";
import { credibilityStats, conditionsMarquee } from "@/lib/site";

const icons = [
  (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  ),
  (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2" />
    </svg>
  ),
  (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
      <path d="M12 2l3 7h7l-5.6 4.4L18 21l-6-4.2L6 21l1.6-7.6L2 9h7z" />
    </svg>
  ),
];

function useCountUp(target: number, decimals: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const raf = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(raf);
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();
}

function StatTile({ stat, index }: { stat: (typeof credibilityStats)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const Icon = icons[index % icons.length];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(true)),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const display = useCountUp(stat.value, stat.decimals ?? 0, active);

  return (
    <div
      ref={ref}
      className="cursor-tilt cursor-spotlight float-on-hover glass-panel-dark group relative overflow-hidden rounded-[var(--r-card)] p-6"
      style={{ transformStyle: "preserve-3d" }}
    >
      <span
        className="absolute left-0 top-0 h-full w-1 bg-[var(--clay-500)] transition-all duration-500"
        style={{ width: "4px" }}
        aria-hidden="true"
      />
      <Icon className="h-7 w-7 text-[var(--clay-300)]" style={{ transform: "translateZ(var(--depth-2))" }} />
      <p
        className="mt-4 font-display text-4xl font-extrabold text-white"
        style={{ transform: "translateZ(var(--depth-1))" }}
      >
        {display}
        {stat.suffix}
      </p>
      <p className="mt-1 text-xs uppercase tracking-wide text-white/60">{stat.label}</p>
    </div>
  );
}

export default function CredibilityStats() {
  const looped = [...conditionsMarquee, ...conditionsMarquee];

  return (
    <section className="section-depth relative overflow-hidden bg-[var(--pine-800)] py-20" style={{ perspective: "var(--perspective-wide)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[var(--clay-300)]"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0.4,
              animation: `spin-slow ${20 + (i % 5) * 6}s linear infinite`,
            }}
          />
        ))}
      </div>

      <div className="container-page relative">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {credibilityStats.map((stat, i) => (
            <StatTile key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>

      <div className="relative mt-14 overflow-hidden border-y border-white/10 py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {looped.map((c, i) => (
            <span key={i} className="text-sm font-medium uppercase tracking-wide text-white/40">
              {c} <span className="mx-4 text-[var(--clay-500)]">&middot;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
