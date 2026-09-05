"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, total]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section
      aria-label="Patient testimonials"
      className="section-pad overflow-hidden bg-[var(--pine-900)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-300)]">
            Patient Stories
          </p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-white">
            What recovery sounds like
          </h2>
        </div>

        <div
          className="relative mx-auto mt-14 flex h-[320px] max-w-3xl items-center justify-center"
          style={{ perspective: "var(--perspective-ultra)" }}
        >
          {testimonials.map((t, i) => {
            let offset = i - index;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const isActive = offset === 0;
            const abs = Math.abs(offset);

            return (
              <div
                key={t.name}
                aria-hidden={!isActive}
                className="glass-panel-dark absolute w-full max-w-md rounded-[var(--r-panel)] p-8 transition-all duration-700 will-change-transform"
                style={{
                  transform: `translateX(${offset * 46}%) rotateY(${offset * -24}deg) scale(${isActive ? 1 : 0.82})`,
                  opacity: abs > 1 ? 0 : isActive ? 1 : 0.45,
                  filter: isActive ? "none" : "blur(2px)",
                  zIndex: 10 - abs,
                  transitionTimingFunction: "var(--ease-out)",
                }}
              >
                <svg viewBox="0 0 32 24" width="32" height="24" fill="var(--clay-500)" aria-hidden="true">
                  <path d="M0 24V14.4C0 6.4 4.8 1.2 12.8 0l1.6 4.8C9.6 6 7.2 8.8 7.2 12.8H12.8V24H0ZM17.6 24V14.4C17.6 6.4 22.4 1.2 30.4 0L32 4.8c-4.8 1.2-7.2 4-7.2 8H30.4V24H17.6Z" />
                </svg>
                <p className="mt-4 text-lg leading-relaxed text-white/90">{t.quote}</p>
                <p className="mt-5 font-semibold text-white">{t.name}</p>
                <p className="text-sm text-[var(--clay-300)]">{t.condition}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="magnetic flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
          >
            &#8592;
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-[var(--clay-500)]" : "w-2 bg-white/25"}`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="magnetic flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}
