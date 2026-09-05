"use client";

import { useEffect } from "react";
import { lerp } from "@/lib/motion-helpers";

/**
 * A single global requestAnimationFrame loop that writes pointer + scroll
 * state onto <html> as CSS custom properties, so any component anywhere can
 * react to the cursor and scroll with pure CSS (see .cursor-tilt,
 * .cursor-spotlight, .magnetic, .parallax-* in globals.css) without each one
 * running its own JS.
 */
export default function MotionSystem() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let targetX = 0.5;
    let targetY = 0.5;
    let px = 0.5;
    let py = 0.5;
    let targetScroll = 0;
    let scroll = 0;
    let rafPending = false;

    function apply() {
      rafPending = false;

      if (reduceMotion.matches) {
        px = targetX;
        py = targetY;
        scroll = targetScroll;
      } else {
        px = lerp(px, targetX, 0.08);
        py = lerp(py, targetY, 0.08);
        scroll = lerp(scroll, targetScroll, 0.12);
      }

      root.style.setProperty("--_px", px.toFixed(4));
      root.style.setProperty("--_py", py.toFixed(4));
      root.style.setProperty("--_cursor-x", `${(px * 100).toFixed(2)}%`);
      root.style.setProperty("--_cursor-y", `${(py * 100).toFixed(2)}%`);
      root.style.setProperty("--_scroll", scroll.toFixed(4));

      const stillMoving =
        Math.abs(px - targetX) > 0.0008 ||
        Math.abs(py - targetY) > 0.0008 ||
        Math.abs(scroll - targetScroll) > 0.0008;
      if (stillMoving) requestTick();
    }

    function requestTick() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(apply);
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      targetX = e.clientX / window.innerWidth;
      targetY = e.clientY / window.innerHeight;
      requestTick();
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      requestTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    requestTick();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
