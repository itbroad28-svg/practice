/**
 * ─────────────────────────────────────────────────────────────────────────
 * MOCK EMAIL ADAPTER — replace before production.
 *
 * Phase 1 does not integrate a real transactional email provider. This
 * module implements the same interface a real adapter (e.g. Resend, SES,
 * Postmark, SendGrid) would, but simply logs the email to the console
 * instead of sending it. Swap the implementation of `sendMail` below for a
 * real provider call when ready — nothing else in the codebase needs to
 * change since callers only depend on this module's exported functions.
 * ─────────────────────────────────────────────────────────────────────────
 */

interface MailPayload {
  to: string;
  subject: string;
  body: string;
}

async function sendMail({ to, subject, body }: MailPayload): Promise<void> {
  // eslint-disable-next-line no-console
  console.log(
    [
      "\n──────────── [MOCK EMAIL ADAPTER] ────────────",
      `To:      ${to}`,
      `Subject: ${subject}`,
      "Body:",
      body,
      "────────────────────────────────────────────────\n",
    ].join("\n")
  );
}

export async function sendVerificationEmail(to: string, token: string): Promise<void> {
  const verifyUrl = `${process.env.FRONTEND_URL ?? "http://localhost:3000"}/verify-email?token=${token}`;
  await sendMail({
    to,
    subject: "Verify your Nexora AI Studio account",
    body: `Welcome to Nexora AI Studio! Verify your email by visiting:\n${verifyUrl}`,
  });
}

export async function sendPasswordResetEmail(to: string, token: string): Promise<void> {
  const resetUrl = `${process.env.FRONTEND_URL ?? "http://localhost:3000"}/reset-password?token=${token}`;
  await sendMail({
    to,
    subject: "Reset your Nexora AI Studio password",
    body: `We received a request to reset your password. Reset it by visiting:\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
  });
}
