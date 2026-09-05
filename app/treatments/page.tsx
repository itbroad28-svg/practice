import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TreatmentsShowcase from "@/components/home/TreatmentsShowcase";
import TreatmentDetailList from "@/components/TreatmentDetailList";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Treatments — 20 Modalities Under One Roof",
  description:
    "From manual therapy and dry needling to shockwave and laser therapy — explore DocFit's full range of physiotherapy treatments and session lengths.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Toolkit"
        title="20 treatments, chosen because your assessment points to them"
        lede="We don't stack techniques for their own sake. Here's everything we draw from, and how long each session runs."
      />

      <TreatmentsShowcase />

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              Session Options
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
              The 8 core modalities, with session length
            </h2>
          </div>
          <div className="mt-10">
            <TreatmentDetailList />
          </div>
        </div>
      </section>

      <section className="bg-[var(--pine-800)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Ready to find out what fits?</h2>
          <p className="mt-2 text-white/70">A single assessment tells us exactly which combination is right for you.</p>
          <div className="mt-6">
            <Button href="/contact" variant="primary">
              Book Your Assessment
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
