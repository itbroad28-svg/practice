export const site = {
  name: "DocFit",
  legalName: "DocFit — Physiotherapy and Regenerative Rehabilitation",
  shortName: "DocFit",
  tagline: "Move better. Feel better. Live better.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://docfit.pk",
  phone: "0315 1537153",
  phoneHref: "tel:+923151537153",
  whatsappNumber: "923151537153",
  whatsappHref:
    "https://wa.me/923151537153?text=" +
    encodeURIComponent("Hi, I'd like to book a physiotherapy appointment at DocFit."),
  email: "info@docfit.pk",
  address: "Office # F9, 1st Floor, Kashif Plaza, F-8 Markaz, Islamabad, Pakistan",
  mapEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=73.0226%2C33.7058%2C73.0426%2C33.7158&layer=mapnik&marker=33.7108%2C73.0326",
  mapLinkHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Kashif Plaza, F-8 Markaz, Islamabad, Pakistan"),
  clinician: "Dr. Qamar uz Zaman",
  clinicianCredentials: "DPT, MS-OMPT",
};

export const hours: { day: string; open: string; close: string; closed?: boolean }[] = [
  { day: "Monday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Tuesday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Wednesday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Thursday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Friday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Saturday", open: "10:00 AM", close: "8:00 PM" },
  { day: "Sunday", open: "Closed", close: "", closed: true },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/treatments", label: "Treatments" },
  { href: "/conditions", label: "Conditions" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export const credibilityStats = [
  { label: "Years of Experience", value: 15, suffix: "+" },
  { label: "Patients Assessed & Treated", value: 3000, suffix: "+" },
  { label: "Average Patient Rating", value: 5.0, suffix: "", decimals: 1 },
  { label: "Specialist Modalities", value: 8, suffix: "" },
];

export const conditionsMarquee = [
  "Back pain",
  "Neck pain",
  "Sciatica",
  "Sports injuries",
  "Post-surgical rehab",
  "ACL rehabilitation",
  "Frozen shoulder",
  "Knee pain",
  "Posture",
  "Plantar fasciitis",
];

export const valuePillars = [
  {
    title: "One clinician, every visit",
    body: "Continuity from assessment to discharge — no rotating therapists, no repeating your story.",
  },
  {
    title: "Plain language, always",
    body: "No jargon. You'll always understand what we're doing and why.",
  },
  {
    title: "Assessment-led treatment",
    body: "Techniques are chosen because the assessment points to them — never stacked for their own sake.",
  },
  {
    title: "Honest expectations",
    body: "A realistic picture of what's achievable, and what it will take to get there.",
  },
];

export const carePhilosophy =
  "Assessment-led, evidence-based, one-to-one care. The same clinician sees you every visit, explains things in plain language, sets honest expectations, and treats the person in front of them — not a template.";
