import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import PainMap from "@/components/PainMap";
import Button from "@/components/Button";
import { hours, site, carePhilosophy, valuePillars } from "@/lib/site";
import { founder } from "@/lib/team";

export const metadata: Metadata = {
  title: "About DocFit",
  description:
    "DocFit is a physiotherapy and regenerative rehabilitation clinic in F-8 Markaz, Islamabad, led by Dr. Qamar uz Zaman. Assessment-led, evidence-based, one-to-one care.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DocFit"
        title="Care built around the person, not a template"
        lede={carePhilosophy}
      />

      <section className="section-pad bg-white">
        <div className="container-page grid items-center gap-14 md:grid-cols-2">
          <div
            className="cursor-tilt relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[var(--r-panel)] bg-gradient-to-b from-[var(--pine-600)] to-[var(--pine-900)] shadow-2xl"
            style={{ perspective: "var(--perspective-wide)", transformStyle: "preserve-3d" }}
          >
            <Image src={founder.photo} alt={founder.name} fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover object-top" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              Founder &amp; Lead Clinician
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
              {founder.name}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[var(--clay-600)]">{founder.credentials}</p>
            <p className="mt-5 leading-relaxed text-[var(--muted)]">{founder.bio}</p>
            <blockquote className="mt-6 border-l-4 border-[var(--clay-500)] pl-5 text-lg italic text-[var(--pine-800)]">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bone)]">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              Interactive Pain Map
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
              Where does it hurt?
            </h2>
          </div>
          <div className="mt-12">
            <PainMap />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <h2 className="text-center font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            What we hold ourselves to
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2" style={{ perspective: "var(--perspective-wide)" }}>
            {valuePillars.map((v, i) => (
              <div
                key={v.title}
                className="cursor-tilt cursor-spotlight rounded-[var(--r-card)] bg-[var(--paper)] p-8"
                style={{
                  transformStyle: "preserve-3d",
                  transform: i % 2 === 1 ? "translateZ(var(--depth-1))" : undefined,
                }}
              >
                <h3 className="font-display text-lg font-bold text-[var(--pine-800)]" style={{ transform: "translateZ(var(--depth-2))" }}>
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--pine-900)] text-white">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-300)]">Visit Us</p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold">{site.address}</h2>
            <div className="mt-6">
              <Button href="/contact" variant="primary" className="!bg-[var(--clay-500)] !text-[var(--pine-900)] hover:!bg-[var(--clay-600)]">
                Book Now
              </Button>
            </div>
          </div>
          <ol className="space-y-1" style={{ perspective: "var(--perspective)" }}>
            {hours.map((h, i) => (
              <li
                key={h.day}
                className="flex items-center justify-between border-b border-white/10 py-2.5 text-sm"
                style={{ transform: `translateZ(${i * 2}px)` }}
              >
                <span className="text-white/70">{h.day}</span>
                <span className={h.closed ? "text-white/40" : "font-semibold text-white"}>
                  {h.closed ? "Closed" : `${h.open} – ${h.close}`}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
