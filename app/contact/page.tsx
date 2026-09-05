import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LocationBooking from "@/components/home/LocationBooking";
import FAQAccordion from "@/components/home/FAQAccordion";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book a physiotherapy appointment at DocFit, F-8 Markaz, Islamabad. Online, by phone, or on WhatsApp — no referral needed.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Your Visit"
        title="No referral needed — just book"
        lede="Online, by phone, or on WhatsApp. We'll confirm your slot within a few hours."
      />
      <LocationBooking />
      <FAQAccordion />
    </>
  );
}
