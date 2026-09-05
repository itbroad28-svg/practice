import Link from "next/link";
import { services as fallbackServices, type Service } from "@/lib/services";

export default function ServicesDeck({ services = fallbackServices }: { services?: Service[] }) {
  return (
    <section aria-label="Our services" className="relative bg-[var(--paper)]">
      <div className="container-page pt-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
          What We Treat You With
        </p>
        <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
          Six services, one clinician
        </h2>
      </div>

      <div className="relative mt-8" style={{ perspective: "var(--perspective-ultra)" }}>
        {services.map((service, i) => (
          <div
            key={service.slug}
            className="sticky top-0 flex h-screen items-center justify-center overflow-hidden"
            style={{ zIndex: i + 1 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(155deg, var(--pine-800), var(--pine-900))`,
                transform: `scale(${1 - i * 0.02})`,
                transformOrigin: "top center",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--clay-500)" }}
            />

            <div
              className="cursor-tilt container-page relative grid items-center gap-10 py-16 md:grid-cols-[auto_1fr]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span
                className="font-display text-[7rem] font-black leading-none text-white/10 md:text-[10rem]"
                style={{ transform: "translateZ(var(--depth-1))" }}
                aria-hidden="true"
              >
                {String(service.order).padStart(2, "0")}
              </span>

              <div style={{ transform: "translateZ(var(--depth-3))" }}>
                <h3 className="font-display text-[var(--fs-h1)] font-bold leading-tight text-white">
                  {service.name}
                </h3>
                <p className="mt-4 max-w-xl text-[var(--fs-body-lg)] text-white/75">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.forConditions.map((c) => (
                    <span
                      key={c}
                      className="rounded-[var(--r-pill)] border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/70"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services#${service.slug}`}
                  className="magnetic glow-border mt-7 inline-flex items-center gap-2 rounded-[var(--r-pill)] bg-[var(--clay-500)] px-6 py-3 text-sm font-semibold text-[var(--pine-900)] transition-transform hover:-translate-y-0.5"
                >
                  Learn more
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
