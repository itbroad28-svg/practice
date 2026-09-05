"use client";

import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { clamp, lerp, smoothstep } from "@/lib/motion-helpers";
import { site } from "@/lib/site";

const FRAME_COUNT = 300;
const FRAME_PATH = (n: number) => `/docfit-hero/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;

/**
 * The homepage hero: a fixed 300-frame scroll-driven canvas. Once built this
 * should not be modified — every frame is preloaded and drawn to a single
 * <canvas>, redrawn only when the computed frame index actually changes.
 */
export default function CinematicHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const drawnIndexRef = useRef(-1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    imagesRef.current = images;

    const loadFrame = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = FRAME_PATH(i + 1);
        img.onload = () => resolve();
        img.onerror = () => resolve();
        images[i] = img;
      });

    (async () => {
      await loadFrame(0);
      if (cancelled) return;
      setReady(true);
      drawFrame(0);

      const batchSize = 12;
      for (let start = 1; start < FRAME_COUNT; start += batchSize) {
        if (cancelled) return;
        const batch = [];
        for (let i = start; i < Math.min(start + batchSize, FRAME_COUNT); i++) batch.push(loadFrame(i));
        await Promise.all(batch);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    if (drawnIndexRef.current === index) return;
    drawnIndexRef.current = index;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetScroll = 0;
    let smoothScroll = 0;
    let initialized = false;
    let rafPending = false;

    const STAGE_END = window.innerWidth <= 640 ? 2400 : 3200;

    const getScrollDistance = () =>
      clamp(-section.getBoundingClientRect().top, 0, section.offsetHeight - window.innerHeight);

    function update() {
      rafPending = false;
      targetScroll = getScrollDistance();
      if (!initialized || reduceMotion.matches) {
        smoothScroll = targetScroll;
        initialized = true;
      } else {
        smoothScroll = lerp(smoothScroll, targetScroll, 0.16);
      }
      if (Math.abs(smoothScroll - targetScroll) < 0.08) smoothScroll = targetScroll;

      const progress = clamp(smoothScroll / STAGE_END);
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(progress * (FRAME_COUNT - 1)));
      drawFrame(frameIndex);

      const headlineOpacity = 1 - smoothstep(0, 0.32, progress);
      const headlineY = smoothstep(0, 0.32, progress) * -60;
      section!.style.setProperty("--hero-copy-opacity", headlineOpacity.toFixed(3));
      section!.style.setProperty("--hero-copy-y", `${headlineY.toFixed(1)}px`);
      section!.style.setProperty("--hero-scrim", (0.55 - progress * 0.25).toFixed(3));

      if (Math.abs(smoothScroll - targetScroll) > 0.08) requestTick();
      else rafPending = false;
    }

    function requestTick() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    const onScroll = () => requestTick();
    const onResize = () => {
      drawnIndexRef.current = -1;
      requestTick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    requestTick();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [ready]);

  return (
    <div ref={sectionRef} className="cinema-scroll" style={{ height: "calc(100vh + 3200px)" }}>
      <div className="stage bg-[var(--pine-900)]">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        <div
          className="absolute inset-0"
          style={{ background: `rgba(16, 31, 26, var(--hero-scrim, 0.55))` }}
          aria-hidden="true"
        />

        <div
          className="relative flex h-full flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: "var(--hero-copy-opacity, 1)",
            transform: "translateY(var(--hero-copy-y, 0))",
          }}
        >
          <p className="mask-reveal-wrap">
            <span className="mask-reveal inline-block rounded-[var(--r-pill)] border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--clay-300)] backdrop-blur">
              Physiotherapy &amp; Regenerative Rehabilitation
            </span>
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[var(--fs-hero)] font-bold leading-[var(--lh-tight)] text-white">
            <span className="mask-reveal-wrap">
              <span className="mask-reveal inline-block" style={{ "--d": "80ms" } as React.CSSProperties}>
                Move better.
              </span>
            </span>{" "}
            <span className="mask-reveal-wrap">
              <span className="mask-reveal inline-block" style={{ "--d": "180ms" } as React.CSSProperties}>
                Feel better.
              </span>
            </span>{" "}
            <span className="mask-reveal-wrap">
              <span className="mask-reveal inline-block text-[var(--clay-300)]" style={{ "--d": "280ms" } as React.CSSProperties}>
                Live better.
              </span>
            </span>
          </h1>
          <p className="rise-in mt-6 max-w-xl text-[var(--fs-body-lg)] text-white/85" style={{ "--d": "420ms" } as React.CSSProperties}>
            Assessment-led, evidence-based physiotherapy in F-8 Markaz, Islamabad — one clinician,
            every visit.
          </p>
          <div
            className="rise-in mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ "--d": "520ms" } as React.CSSProperties}
          >
            <Button href="/contact" variant="primary">
              Book an Appointment
            </Button>
            <Button href={site.phoneHref} variant="glass" className="text-white">
              Call Now
            </Button>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-8 flex justify-center"
          style={{ opacity: "var(--hero-copy-opacity, 1)" }}
          aria-hidden="true"
        >
          <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/70" />
          </span>
        </div>
      </div>
    </div>
  );
}
