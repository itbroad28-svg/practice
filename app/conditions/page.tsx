import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ConditionsGrid from "@/components/home/ConditionsGrid";
import ConditionsByRegion from "@/components/ConditionsByRegion";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Conditions We Treat",
  description:
    "18 conditions across the spine, hip, shoulder, knee, foot, and sport & surgery — see what DocFit treats and how, grouped by body area.",
  alternates: { canonical: "/conditions" },
};

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Conditions"
        title="18 conditions, grouped by where it hurts"
        lede="From posture-related stiffness to post-surgical rehabilitation — filter by area or browse the full picture below."
      />

      <ConditionsGrid />

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              By Body Area
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
              The full picture
            </h2>
          </div>
          <div className="mt-12">
            <ConditionsByRegion />
          </div>
        </div>
      </section>

      <section className="bg-[var(--pine-800)] py-16 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold">Don&rsquo;t see your condition listed?</h2>
          <p className="mt-2 text-white/70">Book an assessment — we&rsquo;ll tell you honestly whether we can help.</p>
          <div className="mt-6">
            <Button href="/contact" variant="primary">
              Book an Assessment
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
