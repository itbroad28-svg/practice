"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/lib/services";

type Status = "idle" | "loading" | "success" | "error";

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM",
  "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM",
];

export default function AppointmentForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") || "";

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const todayISO = new Date().toISOString().split("T")[0];

  const validate = (data: FormData) => {
    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = "Full name is required.";
    const phone = String(data.get("phone") || "").trim();
    if (!phone) next.phone = "Phone number is required.";
    else if (!/^(\+92\d{10}|03\d{9}|0\d{2,4}-\d{6,8})$/.test(phone.replace(/\s/g, "")))
      next.phone = "Enter a valid Pakistani number (e.g. 03XX-XXXXXXX).";
    if (!data.get("service")) next.service = "Please select a service.";
    if (!data.get("preferredDate")) next.preferredDate = "Please select a date.";
    if (!data.get("preferredTime")) next.preferredTime = "Please select a time.";
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const validationErrors = validate(data);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          service: data.get("service"),
          preferredDate: data.get("preferredDate"),
          preferredTime: data.get("preferredTime"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || "Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-[var(--r-card)] bg-[var(--clay-300)]/25 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--pine-600)] text-white">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="mt-4 text-[var(--fs-h3)] font-bold text-[var(--pine-800)]">
          We&rsquo;ve received your request
        </h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          We&rsquo;ll call you shortly to confirm your appointment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Field label="Full Name" name="name" required error={errors.name}>
        <input id="name" name="name" type="text" className="form-input" aria-describedby="name-error" />
      </Field>

      <Field label="Phone Number" name="phone" required error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="03XX-XXXXXXX"
          className="form-input"
          aria-describedby="phone-error"
        />
      </Field>

      <Field label="Email" name="email" error={errors.email}>
        <input id="email" name="email" type="email" className="form-input" />
      </Field>

      <Field label="Preferred Service" name="service" required error={errors.service}>
        <select id="service" name="service" defaultValue={preselected} className="form-input">
          <option value="">Select a service&hellip;</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred Date" name="preferredDate" required error={errors.preferredDate}>
          <input id="preferredDate" name="preferredDate" type="date" min={todayISO} className="form-input" />
        </Field>

        <Field label="Preferred Time" name="preferredTime" required error={errors.preferredTime}>
          <select id="preferredTime" name="preferredTime" className="form-input">
            <option value="">Select a time&hellip;</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message / Notes" name="message">
        <textarea id="message" name="message" rows={4} className="form-input" />
      </Field>

      {status === "error" && (
        <p className="text-sm text-[var(--signal)]" role="alert">
          {serverError} Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="magnetic inline-flex w-full items-center justify-center rounded-[var(--r-pill)] bg-[var(--pine-600)] px-7 py-3.5 font-semibold text-white shadow-[var(--shadow-button)] transition hover:bg-[var(--pine-700)] disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Request Appointment"}
      </button>

      <style jsx global>{`
        .form-input {
          width: 100%;
          border: 1.5px solid var(--line-strong);
          border-radius: var(--r-card);
          padding: 12px 14px;
          font-size: var(--fs-body);
          background: rgba(255, 255, 255, 0.7);
          transition: transform var(--t-fast) var(--ease-out), border-color var(--t-fast) var(--ease-out),
            box-shadow var(--t-fast) var(--ease-out);
        }
        .form-input:focus {
          border-color: var(--clay-500);
          transform: translateY(-2px);
          box-shadow: var(--shadow-card);
          outline: none;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-[var(--ink)]">
        {label} {required && <span className="text-[var(--signal)]">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-[var(--signal)]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
