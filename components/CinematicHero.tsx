"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button from "./Button";
import PlaceholderImage from "./PlaceholderImage";
import PainPointIllustration from "./PainPointIllustration";
import { clamp, lerp, segmentInOut, smoothstep } from "@/lib/motion-helpers";
import { services } from "@/lib/services";

const carouselServices = services.filter((s) => s.featuredOnHome).slice(0, 6);
const tripled = [...carouselServices, ...carouselServices, ...carouselServices];

const STATS = [
  { label: "Years Experience", value: 12, suffix: "+" },
  { label: "Patients Treated", value: 3000, suffix: "+" },
  { label: "Conditions Treated", value: 13, suffix: "" },
  { label: "Patient Satisfaction", value: 98, suffix: "%" },
];

export default function CinematicHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(carouselServices.length);
  const [animate, setAnimate] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const [statValues, setStatValues] = useState(STATS.map(() => 0));
  const statsDone = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let targetScroll = 0;
    let smoothScroll = 0;
    let initialized = false;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafPending = false;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const getScrollDistance = () =>
      clamp(-section.getBoundingClientRect().top, 0, section.offsetHeight - window.innerHeight);

    const STAGE_END = window.innerWidth <= 640 ? 2600 : 4200;

    function update() {
      rafPending = false;
      targetScroll = getScrollDistance();
      if (!initialized || reduceMotion.matches) {
        smoothScroll = targetScroll;
        initialized = true;
      } else {
        smoothScroll = lerp(smoothScroll, targetScroll, 0.14);
      }
      if (Math.abs(smoothScroll - targetScroll) < 0.08) smoothScroll = targetScroll;

      mouseX = lerp(mouseX, targetMouseX, 0.12);
      mouseY = lerp(mouseY, targetMouseY, 0.12);

      const s1exit = smoothstep(0, 620, smoothScroll);
      const s2 = segmentInOut(smoothScroll, 520, 900, 1500, 1820);
      const s3Enter = Math.pow(smoothstep(1820, 2700, smoothScroll), 1.5);
      const s3Exit = smoothstep(2820, 3200, smoothScroll);
      const s3Visible = s3Enter * (1 - s3Exit);
      const s3Controls = smoothstep(2500, 2820, smoothScroll) * (1 - s3Exit);
      const s4 = segmentInOut(smoothScroll, 2900, 3300, 3900, STAGE_END);
      const progress = clamp(smoothScroll / STAGE_END);

      const root = stage!.style;
      root.setProperty("--mx", reduceMotion.matches ? "0" : mouseX.toFixed(4));
      root.setProperty("--my", reduceMotion.matches ? "0" : mouseY.toFixed(4));

      root.setProperty("--hero-title-y", `${s1exit * -140}px`);
      root.setProperty("--hero-title-scale", (1 - s1exit * 0.06).toFixed(3));
      root.setProperty("--hero-title-opacity", (1 - s1exit).toFixed(3));
      root.setProperty("--hero-cta-opacity", (1 - s1exit).toFixed(3));
      root.setProperty("--hero-bg-scale", (1 + progress * 0.14).toFixed(3));
      root.setProperty("--hero-bg-brightness", (1 - s2.active * 0.18).toFixed(3));

      root.setProperty("--scene2-fg-x", `${mouseX * -16 - s2.enter * 24}px`);
      root.setProperty("--scene2-fg-y", `${mouseY * -6}px`);
      root.setProperty("--scene2-bg-x", `${mouseX * -8}px`);
      root.setProperty("--scene2-opacity", s2.active.toFixed(3));
      root.setProperty("--scene2-panelA-opacity", (1 - smoothstep(1000, 1300, smoothScroll)).toFixed(3));
      root.setProperty("--scene2-panelB-opacity", smoothstep(1100, 1400, smoothScroll).toFixed(3));
      root.setProperty("--scene2-shade-top", (s2.active * 0.42).toFixed(3));
      root.setProperty("--scene2-shade-bottom", (s2.active * 0.5).toFixed(3));

      root.setProperty("--scene3-x", `${(1 - s3Enter) * 340}vw`);
      root.setProperty("--scene3-opacity", s3Visible.toFixed(3));
      root.setProperty("--scene3-visibility", s3Visible > 0.01 ? "visible" : "hidden");
      root.setProperty("--scene3-controls-opacity", s3Controls.toFixed(3));
      root.setProperty("--scene3-controls-events", s3Controls > 0.98 ? "auto" : "none");

      root.setProperty("--scene4-opacity", s4.active.toFixed(3));
      root.setProperty("--scene4-y", `${(1 - s4.enter) * 60}px`);

      const statProgress = smoothstep(2900, 3500, smoothScroll);
      if (statProgress > 0 && !statsDone.current) {
        setStatValues(STATS.map((s) => Math.round(s.value * statProgress)));
        if (statProgress >= 1) statsDone.current = true;
      }

      const needsMore =
        Math.abs(smoothScroll - targetScroll) > 0.08 ||
        Math.abs(mouseX - targetMouseX) > 0.001 ||
        Math.abs(mouseY - targetMouseY) > 0.001;
      if (needsMore) requestTick();
      else rafPending = false;
    }

    function requestTick() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    const onScroll = () => requestTick();
    const onResize = () => requestTick();
    const onPointerMove = (e: PointerEvent) => {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      targetMouseX = e.clientX / window.innerWidth - 0.5;
      targetMouseY = e.clientY / window.innerHeight - 0.5;
      requestTick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    requestTick();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const cardWidthVW = 24;

  const goTo = (dir: 1 | -1) => {
    setAnimate(true);
    setIndex((i) => i + dir);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onEnd = () => {
      const total = carouselServices.length;
      if (index >= total * 2) {
        setAnimate(false);
        setIndex(index - total);
      } else if (index < total) {
        setAnimate(false);
        setIndex(index + total);
      }
    };
    track.addEventListener("transitionend", onEnd);
    return () => track.removeEventListener("transitionend", onEnd);
  }, [index]);

  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  return (
    <div ref={sectionRef} className="cinema-scroll">
      <div ref={stageRef} className="stage">
        {/* Scene 1 — Opening */}
        <div
          className="scene-layer"
          style={{
            transform: "scale(var(--hero-bg-scale, 1))",
            filter: "brightness(var(--hero-bg-brightness, 1))",
          }}
        >
          <div
            className="h-full w-full"
            style={{ background: "radial-gradient(circle at 30% 20%, #1F3F63 0%, #0E2038 55%, #081527 100%)" }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 900"
              className="h-full w-full opacity-30"
              preserveAspectRatio="xMidYMid slice"
            >
              <circle cx="1100" cy="240" r="260" stroke="#3DAA4E" strokeWidth="1.5" fill="none" opacity="0.5" />
              <circle cx="1100" cy="240" r="180" stroke="#7ED88A" strokeWidth="1.5" fill="none" opacity="0.4" />
              <circle cx="1100" cy="240" r="100" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.3" />
              <circle cx="220" cy="700" r="220" stroke="#1F3F63" strokeWidth="1.5" fill="none" opacity="0.5" />
            </svg>
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,32,56,0.55) 0%, rgba(14,32,56,0.25) 45%, rgba(14,32,56,0.65) 100%)",
            }}
          />
        </div>

        <div className="scene-layer flex flex-col items-center justify-center px-6 text-center">
          <h1
            className="max-w-4xl font-display text-[var(--fs-hero)] font-bold leading-[var(--lh-tight)] text-white"
            style={{
              transform: "translateY(var(--hero-title-y, 0)) scale(var(--hero-title-scale, 1))",
              opacity: "var(--hero-title-opacity, 1)",
            }}
          >
            Movement Is Medicine.
          </h1>
          <p
            className="mt-6 max-w-xl text-[var(--fs-body-lg)] text-white/85"
            style={{ opacity: "var(--hero-title-opacity, 1)" }}
          >
            Personalized, evidence-based physiotherapy and rehabilitation care&mdash;built around your
            recovery, your goals, your life.
          </p>
          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ opacity: "var(--hero-cta-opacity, 1)" }}
          >
            <Button href="/contact" variant="primary">
              Book an Appointment
            </Button>
            <Button href="tel:+923151035979" variant="secondary" className="text-white">
              Call Now
            </Button>
          </div>
        </div>

        {/* Scene 2 — Problem to Solution */}
        <div
          className="scene-layer"
          style={{
            opacity: "var(--scene2-opacity, 0)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{ transform: "translateX(var(--scene2-bg-x, 0))" }}
          >
            <PlaceholderImage label="Clinic interior — wide shot" tone="navy" className="h-full w-full" />
          </div>
          <div
            className="absolute inset-0 flex items-end justify-end p-10"
            style={{ transform: "translate(var(--scene2-fg-x, 0), var(--scene2-fg-y, 0))" }}
          >
            <PainPointIllustration
              region="lowerBack"
              label="Therapist hands guiding a stretch"
              className="h-2/3 w-1/2 rounded-[var(--radius-lg)] shadow-2xl"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,32,56,var(--scene2-shade-top,0)) 0%, transparent 50%, rgba(14,32,56,var(--scene2-shade-bottom,0)) 100%)",
            }}
          />
          <div className="relative flex h-full items-center justify-center px-6">
            <div className="relative max-w-xl text-center">
              <p
                className="absolute inset-0 text-[var(--fs-h2)] font-display font-semibold text-white"
                style={{ opacity: "var(--scene2-panelA-opacity, 1)" }}
              >
                Chronic pain and limited mobility shouldn&rsquo;t have to interrupt your life.
              </p>
              <p
                className="text-[var(--fs-h2)] font-display font-semibold text-white"
                style={{ opacity: "var(--scene2-panelB-opacity, 0)" }}
              >
                Mediplex builds a personalized assessment, hands-on therapy, and a recovery plan around
                you.
              </p>
            </div>
          </div>
        </div>

        {/* Scene 3 — Services carousel */}
        <div
          className="scene-layer flex flex-col items-center justify-center bg-[var(--color-navy-900)]"
          style={{
            transform: "translateX(var(--scene3-x, 340vw))",
            opacity: "var(--scene3-opacity, 0)",
            visibility: "var(--scene3-visibility, hidden)" as React.CSSProperties["visibility"],
          }}
        >
          <h2 className="mb-8 text-center font-display text-[var(--fs-h2)] font-bold text-white">
            Conditions We Treat
          </h2>
          <div className="relative w-full overflow-hidden px-4">
            <div
              ref={trackRef}
              className="flex gap-6"
              style={{
                transform: `translate3d(-${index * cardWidthVW}vw, 0, 0)`,
                transition: animate ? "transform 640ms var(--ease-cinematic)" : "none",
              }}
            >
              {tripled.map((svc, i) => (
                <Link
                  key={`${svc.slug}-${i}`}
                  href={`/services#${svc.slug}`}
                  className="group shrink-0 rounded-[var(--radius-lg)] bg-white p-5 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                  style={{ width: "min(82vw, 320px)" }}
                >
                  <PainPointIllustration
                    region={svc.region}
                    label={svc.imageQuery}
                    className="mb-4 h-32 w-full rounded-[var(--radius-md)]"
                  />
                  <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
                    {svc.name}
                  </h3>
                  <p className="mt-1 text-[var(--fs-small)] text-[var(--color-ink-600)]">{svc.summary}</p>
                </Link>
              ))}
            </div>
          </div>
          <div
            className="mt-8 flex gap-4"
            style={{
              opacity: "var(--scene3-controls-opacity, 0)",
              pointerEvents: "var(--scene3-controls-events, none)" as React.CSSProperties["pointerEvents"],
            }}
          >
            <button
              aria-label="Previous service"
              onClick={() => goTo(-1)}
              className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-[var(--color-navy-700)] shadow-[var(--shadow-card)]"
            >
              &#8592;
            </button>
            <button
              aria-label="Next service"
              onClick={() => goTo(1)}
              className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-[var(--color-navy-700)] shadow-[var(--shadow-card)]"
            >
              &#8594;
            </button>
          </div>
        </div>

        {/* Scene 4 — Trust / stats close */}
        <div
          className="scene-layer flex flex-col items-center justify-center bg-[var(--color-navy-900)] px-6 text-center"
          style={{
            opacity: "var(--scene4-opacity, 0)",
            transform: "translateY(var(--scene4-y, 60px))",
          }}
        >
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-extrabold text-[var(--color-green-300)]">
                  {statValues[i]}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-white/30">Figures editable / client-provided</p>

          <h2 className="mt-10 max-w-lg font-display text-[var(--fs-h2)] font-bold text-white">
            Your recovery starts with one call.
          </h2>
          <a
            href="tel:+923151035979"
            className="mt-4 text-2xl font-bold text-[var(--color-green-300)] underline-offset-4 hover:underline"
          >
            +92 315 1035979
          </a>
          <div className="mt-6">
            <Button href="/contact" variant="primary">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
