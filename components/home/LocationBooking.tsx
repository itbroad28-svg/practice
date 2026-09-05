"use client";

import { Suspense } from "react";
import AppointmentForm from "@/components/AppointmentForm";
import { site } from "@/lib/site";

const bookingSteps = [
  { icon: "globe", title: "Book Online", body: "Fill in the form and we'll confirm your slot within a few hours." },
  { icon: "chat", title: "WhatsApp Us", body: "Message us directly for the fastest response and quick questions." },
  { icon: "phone", title: "Call the Clinic", body: "Speak to our front desk to find a same-day or next-day slot." },
];

const icons: Record<string, React.ReactNode> = {
  globe: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 11.5a8.5 8.5 0 0 1-11.9 7.8L3 21l1.7-6.1A8.5 8.5 0 1 1 21 11.5Z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  ),
};

export default function LocationBooking() {
  return (
    <section id="book" aria-label="Location and booking" className="section-pad bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">Visit or Book</p>
          <h2 className="mt-2 font-display text-[var(--fs-h2)] font-bold text-[var(--pine-800)]">
            Three ways to get started
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {bookingSteps.map((step, i) => (
            <div
              key={step.title}
              className="cursor-spotlight rise-in rounded-[var(--r-card)] border border-[var(--line)] bg-[var(--paper)] p-6"
              style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--pine-700)] text-white">
                {icons[step.icon]}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[var(--pine-800)]">{step.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="cursor-tilt relative overflow-hidden rounded-[var(--r-panel)] shadow-[var(--shadow-card)]" style={{ perspective: "var(--perspective-wide)" }}>
            <iframe
              title={`${site.name} location`}
              src={site.mapEmbedSrc}
              className="h-[360px] w-full lg:h-full"
              style={{ border: 0, minHeight: 360 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.18), transparent 40%)" }}
            />
            <div className="glass-panel absolute bottom-4 left-4 right-4 rounded-[var(--r-card)] p-4 sm:right-auto sm:max-w-xs">
              <p className="text-sm font-semibold text-[var(--pine-800)]">{site.name}</p>
              <p className="mt-1 text-xs text-[var(--muted)]">{site.address}</p>
              <a href={site.mapLinkHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-[var(--clay-600)] hover:underline">
                Get directions &rarr;
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-[var(--r-panel)] p-6 sm:p-8">
            <h3 className="mb-6 font-display text-xl font-bold text-[var(--pine-800)]">Request an Appointment</h3>
            <Suspense fallback={null}>
              <AppointmentForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
