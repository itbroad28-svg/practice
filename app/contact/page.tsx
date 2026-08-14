import type { Metadata } from "next";
import { Suspense } from "react";
import AppointmentForm from "@/components/AppointmentForm";
import { hours, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description:
    "Book a physiotherapy appointment at Mediplex Health Care Centre, Rawalpindi. Call, WhatsApp, or fill out our online form.",
  alternates: { canonical: "/contact" },
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function ContactPage() {
  const todayName = dayNames[new Date().getDay()];

  return (
    <>
      <section className="section-pad bg-[var(--color-paper)]">
        <div className="container-page max-w-2xl text-center">
          <h1 className="font-display text-[var(--fs-h1)] font-bold text-[var(--color-navy-700)]">
            Book Your Appointment
          </h1>
          <p className="mt-4 text-[var(--color-ink-600)]">
            We&rsquo;ll confirm your slot within a few hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">
              Request an Appointment
            </h2>
            <Suspense fallback={null}>
              <AppointmentForm />
            </Suspense>
          </div>

          <div className="space-y-8">
            <div className="overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]">
              <iframe
                title="Mediplex Health Care Centre location"
                src={site.mapEmbedSrc}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div>
              <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-navy-700)]">Clinic Hours</h3>
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {hours.map((h) => (
                    <tr
                      key={h.day}
                      className={
                        h.day === todayName
                          ? "border-l-4 border-[var(--color-green-500)] bg-[var(--color-paper)]"
                          : ""
                      }
                    >
                      <td className="py-1.5 pl-3 font-medium text-[var(--color-ink-900)]">{h.day}</td>
                      <td className="py-1.5 pr-3 text-right text-[var(--color-ink-600)]">
                        {h.open} &ndash; {h.close}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <strong>Address:</strong> {site.address}
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href={site.phoneHref} className="text-[var(--color-green-600)] hover:underline">
                  {site.phone}
                </a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${site.email}`} className="text-[var(--color-green-600)] hover:underline">
                  {site.email}
                </a>
              </p>
            </div>

            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-green-500)] px-6 py-3 font-semibold text-white shadow-[var(--shadow-button)]"
            >
              Chat on WhatsApp
            </a>

            <p className="text-xs text-[var(--color-ink-600)]">
              Medical &amp; health &middot;{" "}
              <a href="/services" className="text-[var(--color-green-600)] hover:underline">
                We treat 13+ conditions
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
