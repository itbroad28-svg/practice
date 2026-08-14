import type { Metadata } from "next";
import PlaceholderImage from "@/components/PlaceholderImage";
import StaffAvatar from "@/components/StaffAvatar";
import Button from "@/components/Button";
import { hours, site } from "@/lib/site";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mediplex Health Care Centre's patient-first approach to physiotherapy and rehabilitation in Rawalpindi.",
  alternates: { canonical: "/about" },
};

const steps = [
  {
    n: "01",
    title: "Assess",
    body: "A thorough evaluation of your condition, history, and goals to build a clear picture of your recovery path.",
  },
  {
    n: "02",
    title: "Treat",
    body: "Personalized hands-on therapy paired with a guided exercise plan tailored to your specific needs.",
  },
  {
    n: "03",
    title: "Recover",
    body: "Ongoing progress tracking and a plan for long-term movement health, well beyond your last session.",
  },
];

const gallery = [
  "Reception & waiting area",
  "Treatment room",
  "Exercise & rehab equipment",
  "Manual therapy suite",
  "Consultation room",
  "Clinic exterior",
];

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const todayName = dayNames[new Date().getDay()];
const today = hours.find((h) => h.day === todayName) ?? hours[0];

export default function AboutPage() {
  return (
    <>
      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page max-w-3xl">
          <h1 className="font-display text-[var(--fs-h1)] font-bold text-[var(--color-navy-700)]">
            About Mediplex Health Care Centre
          </h1>
          <p className="mt-4 text-[var(--fs-body-lg)] leading-[var(--lh-relaxed)] text-[var(--color-ink-600)]">
            Mediplex is a physiotherapy and rehabilitation clinic in Rawalpindi built on one belief:
            recovery should be accessible, personalized, and grounded in evidence. Every plan we build
            starts with listening to you, not a one-size-fits-all protocol.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-green-600)]">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
              Patient-first, from day one
            </h2>
            <p className="mt-4 text-[var(--color-ink-600)] leading-[var(--lh-relaxed)]">
              Mediplex was founded to close the gap between clinical rehabilitation and everyday life
              in Rawalpindi &mdash; a place where patients are treated as partners in their own
              recovery, not passive recipients of treatment. Our therapists combine manual therapy,
              guided exercise, and honest communication so every patient understands not just what
              we&rsquo;re doing, but why.
            </p>
          </div>
          <PlaceholderImage
            label="Mediplex clinic facility"
            tone="mixed"
            ratio="4/3"
            className="rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page">
          <h2 className="text-center font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
            Our Approach
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n} className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)]">
                <span className="font-display text-3xl font-extrabold text-[var(--color-green-300)]">
                  {step.n}
                </span>
                <h3 className="mt-3 text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ink-600)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-green-600)]">
            Our Team
          </p>
          <h2 className="mt-2 text-center font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
            Meet the therapists behind your recovery
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm text-[var(--color-ink-600)]">
            Placeholder team profiles &mdash; replace with real staff photos and bios when available.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <StaffAvatar seed={member.name} className="mx-auto h-32 w-32 rounded-full shadow-[var(--shadow-card)]" />
                <h3 className="mt-4 text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-green-600)]">
                  {member.role}
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink-600)]">{member.credentials}</p>
                <p className="mt-3 text-sm text-[var(--color-ink-600)]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page">
          <h2 className="font-display text-[var(--fs-h2)] font-bold text-[var(--color-navy-700)]">
            Our Facility
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((label) => (
              <div key={label} className="overflow-hidden rounded-[var(--radius-md)]">
                <PlaceholderImage
                  label={label}
                  tone="mixed"
                  ratio="1/1"
                  className="transition-transform duration-[var(--dur-normal)] hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-navy-900)] text-white">
        <div className="container-page grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-[var(--fs-h2)] font-bold">Visit Us</h2>
            <p className="mt-2 text-white/70">{site.address}</p>
            <p className="mt-1 text-white/70">
              Today ({today.day}): {today.open} &ndash; {today.close}
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="primary">
                Book Now
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm text-white/70">
            {hours.map((h) => (
              <div key={h.day} className="flex justify-between border-b border-white/10 py-1">
                <span>{h.day}</span>
                <span>
                  {h.open}&ndash;{h.close}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
