"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp, lerp } from "@/lib/motion-helpers";
import { founder } from "@/lib/team";

export default function Clinician() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafPending = false;
    let current = 0;

    function update() {
      rafPending = false;
      const rect = section!.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp((vh - rect.top) / (rect.height + vh));
      const target = progress;
      current = reduceMotion.matches ? target : lerp(current, target, 0.15);
      const rotateY = lerp(-14, 14, current);
      const rotateX = lerp(6, -6, current);
      const lift = lerp(0, 24, Math.sin(current * Math.PI));
      const scale = lerp(0.96, 1.04, Math.sin(current * Math.PI));
      card!.style.transform = `perspective(var(--perspective-wide)) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) translateZ(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      if (Math.abs(current - target) > 0.002) requestTick();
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
    <section ref={sectionRef} aria-label="Your clinician" className="section-pad bg-[var(--bone)] overflow-hidden">
      <div className="container-page grid items-center gap-14 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm" style={{ perspective: "var(--perspective-wide)" }}>
          <div
            ref={cardRef}
            className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-panel)] bg-gradient-to-b from-[var(--pine-600)] to-[var(--pine-900)] shadow-2xl will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src={founder.photo}
              alt={founder.name}
              fill
              sizes="(max-width: 768px) 90vw, 420px"
              className="object-cover object-top"
              style={{ transform: "translateZ(var(--depth-1))" }}
            />
          </div>

          {founder.badges.map((badge, i) => (
            <span
              key={badge}
              className="glass-panel absolute rounded-[var(--r-pill)] px-4 py-2 text-xs font-semibold text-[var(--pine-800)] shadow-lg"
              style={{
                transform: `translateZ(${40 + i * 20}px)`,
                top: i === 0 ? "8%" : undefined,
                right: i === 0 ? "-8%" : "-4%",
                bottom: i === 1 ? "10%" : undefined,
                left: i === 1 ? "-6%" : undefined,
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
            Your Clinician
          </p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            {founder.name}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[var(--clay-600)]">
            {founder.credentials} — {founder.role}
          </p>
          <blockquote className="mt-6 border-l-4 border-[var(--clay-500)] pl-5 text-lg italic text-[var(--pine-800)]">
            &ldquo;{founder.quote}&rdquo;
          </blockquote>
          <p className="mt-5 leading-relaxed text-[var(--muted)]">{founder.bio}</p>
        </div>
      </div>
    </section>
  );
}
