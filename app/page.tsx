import type { Metadata } from "next";
import CinematicHero from "@/components/CinematicHero";
import Button from "@/components/Button";
import Card from "@/components/Card";
import PlaceholderImage from "@/components/PlaceholderImage";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Physiotherapy & Rehabilitation Clinic in Rawalpindi",
  description:
    "Book personalized, evidence-based physiotherapy at Mediplex Health Care Centre, Rawalpindi. Treating musculoskeletal, neurological, and chronic conditions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />

      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-green-600)]">
              Comprehensive Care
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
              13+ conditions treated under one roof
            </h2>
            <p className="mt-3 text-[var(--color-ink-600)]">
              From sports injuries to neurological rehabilitation, our therapists build a plan around
              your specific condition and goals.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <Card key={s.slug}>
                <PlaceholderImage label={s.imageQuery} tone="mixed" ratio="4/3" />
                <div className="p-5">
                  <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">{s.name}</h3>
                  <p className="mt-2 text-[var(--fs-small)] text-[var(--color-ink-600)]">{s.summary}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button href="/services" variant="outline-navy">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-navy-900)] text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Ready to start your recovery?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/70">
            We&rsquo;ll confirm your slot within a few hours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book an Appointment
            </Button>
            <Button href="tel:+923151035979" variant="secondary" className="text-white">
              Call Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
