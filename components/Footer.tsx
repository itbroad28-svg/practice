import Link from "next/link";
import Image from "next/image";
import { hours, navLinks, site } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-navy-900)] text-white/80">
      <div className="container-page grid gap-10 py-16 md:py-24 md:grid-cols-4">
        <div>
          <Image
            src="/brand/logo.svg"
            alt="Mediplex Health Care Centre"
            width={160}
            height={50}
            className="h-10 w-auto brightness-0 invert"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Personalized, evidence-based physiotherapy and rehabilitation care in Rawalpindi.
            Movement is medicine.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[var(--color-green-300)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-[var(--color-green-300)]">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>{site.address}</li>
            <li>
              <a href={site.phoneHref} className="hover:text-[var(--color-green-300)]">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--color-green-300)]">
                {site.email}
              </a>
            </li>
            <li>Open daily &mdash; {hours[0].open}&ndash;{hours[0].close}</li>
            <li>
              <a
                href={site.mapLinkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block h-20 w-full overflow-hidden rounded-[var(--radius-sm)] border border-white/15 bg-[var(--color-navy-700)] text-xs text-white/50"
                aria-label="Open location in Google Maps"
              >
                <span className="flex h-full items-center justify-center">View on Google Maps</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {year} Mediplex Health Care Centre. All rights reserved.</p>
          <p>Rawalpindi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
