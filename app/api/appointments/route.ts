import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { services } from "@/lib/services";

const phoneRegex = /^(\+92\d{10}|03\d{9}|0\d{2,4}-\d{6,8})$/;

type AppointmentPayload = {
  name: string;
  phone: string;
  email?: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  company?: string; // honeypot
};

export async function POST(req: NextRequest) {
  let payload: AppointmentPayload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (payload.company) {
    // Honeypot triggered — silently accept without sending.
    return NextResponse.json({ success: true });
  }

  const { name, phone, email, service, preferredDate, preferredTime, message } = payload;

  if (!name?.trim() || !phone?.trim() || !service || !preferredDate || !preferredTime) {
    return NextResponse.json({ success: false, error: "Missing required fields." }, { status: 400 });
  }

  if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
    return NextResponse.json({ success: false, error: "Invalid phone number format." }, { status: 400 });
  }

  const serviceName = services.find((s) => s.slug === service)?.name || service;

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CLINIC_NOTIFY_EMAIL;

  if (!resendKey || !notifyEmail) {
    console.warn("RESEND_API_KEY or CLINIC_NOTIFY_EMAIL not set — appointment logged but no email sent.", {
      name,
      phone,
      email,
      serviceName,
      preferredDate,
      preferredTime,
      message,
    });
    return NextResponse.json({ success: true, emailSent: false });
  }

  try {
    const resend = new Resend(resendKey);
    await resend.emails.send({
      from: "DocFit Appointments <onboarding@resend.dev>",
      to: notifyEmail,
      reply_to: email || undefined,
      subject: `New Appointment Request — ${name}`,
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "—"}`,
        `Service: ${serviceName}`,
        `Preferred Date: ${preferredDate}`,
        `Preferred Time: ${preferredTime}`,
        `Message: ${message || "—"}`,
      ].join("\n"),
    });

    return NextResponse.json({ success: true, emailSent: true });
  } catch (err) {
    console.error("Failed to send appointment email", err);
    return NextResponse.json(
      { success: false, error: "Failed to send notification email." },
      { status: 502 }
    );
  }
}
