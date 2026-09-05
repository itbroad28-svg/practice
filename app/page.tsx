import type { Metadata } from "next";
import CinematicHero from "@/components/CinematicHero";
import CredibilityStats from "@/components/home/CredibilityStats";
import ServicesDeck from "@/components/home/ServicesDeck";
import TreatmentsShowcase from "@/components/home/TreatmentsShowcase";
import ConditionsGrid from "@/components/home/ConditionsGrid";
import HowItWorks from "@/components/home/HowItWorks";
import Clinician from "@/components/home/Clinician";
import Testimonials from "@/components/home/Testimonials";
import LocationBooking from "@/components/home/LocationBooking";
import FAQAccordion from "@/components/home/FAQAccordion";
import ClosingCTA from "@/components/home/ClosingCTA";
import { getServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Physiotherapy & Regenerative Rehabilitation in Islamabad",
  description:
    "DocFit is a physiotherapy and regenerative rehabilitation clinic in F-8 Markaz, Islamabad. Assessment-led, evidence-based care for back pain, sciatica, sports injuries, and more — no referral needed.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const services = await getServices();
  return (
    <>
      <CinematicHero />
      <CredibilityStats />
      <ServicesDeck services={services} />
      <TreatmentsShowcase />
      <ConditionsGrid />
      <HowItWorks />
      <Clinician />
      <Testimonials />
      <LocationBooking />
      <FAQAccordion />
      <ClosingCTA />
    </>
  );
}
