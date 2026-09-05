import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesDeck from "@/components/home/ServicesDeck";
import ServiceTileGrid from "@/components/ServiceTileGrid";
import Button from "@/components/Button";
import { site } from "@/lib/site";
import { getServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Physiotherapy & Regenerative Rehabilitation",
  description:
    "Explore DocFit's six core services: chiropractic and manual therapy, pain care, wellness and posture, joint health, acupuncture and cupping, and sports and regenerative therapy.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Six services built around how you actually recover"
        lede="Every plan starts with an assessment — not a menu. Here's the full toolkit we draw from."
      />

      <ServicesDeck services={services} />

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              At a Glance
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
              Tap any service for a quick look
            </h2>
          </div>
          <div className="mt-10">
            <ServiceTileGrid services={services} />
          </div>
        </div>
      </section>

      <section className="bg-[var(--pine-800)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Not sure which service you need?</h2>
          <p className="mt-2 text-white/70">Talk to our team — we&rsquo;ll point you in the right direction.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book Now
            </Button>
            <Button href={site.phoneHref} variant="glass" className="text-white">
              Call Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
