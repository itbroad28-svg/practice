import Link from "next/link";
import Image from "next/image";
import { hours, navLinks, site } from "@/lib/site";
import { services } from "@/lib/services";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  const year = new Date().getFullYear();
  const today = hours.find((h) => !h.closed) ?? hours[0];

  return (
    <footer className="relative overflow-hidden bg-[var(--pine-900)] text-white/80">
      {/* Looping animated illustration scene — no clinic footage was supplied, so this is a
          generative pine/clay scene rather than an invented stock photo. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
        <div
          className="absolute -left-32 top-0 h-[480px] w-[480px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--pine-500) 0%, transparent 70%)", animation: "spin-slow 60s linear infinite" }}
        />
        <div
          className="absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--clay-500) 0%, transparent 70%)", opacity: 0.5, animation: "spin-slow-reverse 70s linear infinite" }}
        />
        <svg className="absolute inset-0 h-full w-full opacity-[0.14]" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice">
          <circle cx="220" cy="650" r="260" stroke="var(--clay-300)" strokeWidth="1" fill="none" />
          <circle cx="1220" cy="620" r="340" stroke="var(--clay-300)" strokeWidth="1" fill="none" />
          <circle cx="720" cy="760" r="180" stroke="var(--clay-300)" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="container-page relative grid gap-10 py-16 md:py-24 md:grid-cols-4">
        <div className="rise-in" style={{ "--d": "0ms" } as React.CSSProperties}>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt={site.name}
              width={100}
              height={100}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-white/25"
            />
            <span className="font-display text-xl font-bold text-white">{site.shortName}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{site.tagline}</p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/40">
            Physiotherapy and Regenerative Rehabilitation — F-8 Markaz, Islamabad.
          </p>
        </div>

        <div className="rise-in" style={{ "--d": "80ms" } as React.CSSProperties}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="magnetic inline-block hover:text-[var(--clay-300)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise-in" style={{ "--d": "160ms" } as React.CSSProperties}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="magnetic inline-block hover:text-[var(--clay-300)]">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise-in" style={{ "--d": "240ms" } as React.CSSProperties}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Newsletter</h3>
          <p className="mt-4 text-sm text-white/60">Recovery tips and clinic updates, occasionally.</p>
          <NewsletterForm />

          <div className="mt-6 space-y-2 text-sm">
            <a href={site.phoneHref} className="magnetic block hover:text-[var(--clay-300)]">
              {site.phone}
            </a>
            <p className="text-white/50">
              Today: {today.closed ? "Closed" : `${today.open} – ${today.close}`}
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {year} {site.legalName}. All rights reserved.</p>
          <p>F-8 Markaz, Islamabad, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
