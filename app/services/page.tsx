import type { Metadata } from "next";
import PlaceholderImage from "@/components/PlaceholderImage";
import ServicesJumpNav from "@/components/ServicesJumpNav";
import ServiceSection from "@/components/ServiceSection";
import Button from "@/components/Button";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Comprehensive Physiotherapy & Rehabilitation",
  description:
    "Explore Mediplex's full range of physiotherapy services: musculoskeletal, neurological, sports, post-surgical, and chronic pain rehabilitation in Rawalpindi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-center overflow-hidden">
        <PlaceholderImage
          label="Clinic interior — services hero"
          tone="navy"
          className="absolute inset-0 h-full w-full"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(14,32,56,0.6), rgba(14,32,56,0.75))" }}
        />
        <div className="container-page relative py-24 text-white">
          <h1 className="max-w-3xl font-display text-[var(--fs-h1)] font-bold">
            Comprehensive Physiotherapy &amp; Rehabilitation Services
          </h1>
          <p className="mt-4 max-w-xl text-[var(--fs-body-lg)] text-white/85">
            We treat the full spectrum of musculoskeletal, neurological, and chronic conditions with
            personalized, hands-on care.
          </p>
        </div>
      </section>

      <ServicesJumpNav />

      {services.map((service, i) => (
        <ServiceSection key={service.slug} service={service} reverse={i % 2 === 1} tint={i % 2 === 1} />
      ))}

      <section className="bg-[var(--color-navy-700)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">
            Not sure which service you need?
          </h2>
          <p className="mt-2 text-white/70">Talk to our team &mdash; we&rsquo;ll point you in the right direction.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book Now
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
