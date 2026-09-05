"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/Button";
import { clamp } from "@/lib/motion-helpers";
import { site } from "@/lib/site";

export default function ClosingCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rings = ringsRef.current;
    if (!section || !rings) return;
    let rafPending = false;

    function update() {
      rafPending = false;
      const rect = section!.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp((vh - rect.top) / (rect.height + vh));
      rings!.style.transform = `rotate(${(progress * 40).toFixed(2)}deg) scale(${(0.9 + progress * 0.25).toFixed(3)})`;
    }
    function requestTick() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", requestTick, { passive: true });
    requestTick();
    return () => window.removeEventListener("scroll", requestTick);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Book your appointment"
      className="relative overflow-hidden bg-[var(--pine-900)] py-28 text-center"
      style={{ perspective: "var(--perspective-ultra)" }}
    >
      <div
        ref={ringsRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <span className="absolute inset-0 rounded-full border border-[var(--clay-500)]/20" />
        <span className="absolute inset-24 rounded-full border border-[var(--clay-500)]/25" />
        <span className="absolute inset-48 rounded-full border border-[var(--clay-300)]/20" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(500px circle at var(--_cursor-x, 50%) var(--_cursor-y, 50%), rgba(201,162,122,0.16), transparent 60%)",
        }}
      />

      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-[var(--clay-300)]"
          style={{
            left: `${(i * 29) % 100}%`,
            top: `${(i * 61) % 100}%`,
            opacity: 0.5,
            animation: `spin-slow ${16 + (i % 6) * 4}s linear infinite`,
          }}
        />
      ))}

      <div className="container-page relative">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-300)]">
          Ready When You Are
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-[var(--fs-h1)] font-bold text-white">
          Your recovery starts with one visit.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-white/70">No referral needed — book online, by phone, or on WhatsApp.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact" variant="primary" className="!bg-[var(--clay-500)] !text-[var(--pine-900)] hover:!bg-[var(--clay-600)]">
            Book an Appointment
          </Button>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic inline-flex items-center justify-center gap-2 rounded-[var(--r-pill)] border-[1.5px] border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
