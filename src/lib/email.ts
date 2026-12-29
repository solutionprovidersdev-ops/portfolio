/**
 * ─────────────────────────────────────────────────────────────────────────────
 * Email delivery.
 *
 * Talks to Resend's REST API directly — no SDK, no extra dependency.
 * The only thing it needs is a RESEND_API_KEY in the environment.
 *
 * ⚠ NOT YET CONNECTED. Until you provision Resend (see README → "Wiring up
 *   email"), `isEmailConfigured()` is false and the contact form will say so
 *   out loud rather than pretending the message was sent.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Generic client identifier. Resend rejects requests with no User-Agent (403). */
const USER_AGENT = "portfolio-contact-form/1.0";

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("Email is not configured: RESEND_API_KEY and CONTACT_FROM are required.");
    this.name = "EmailNotConfiguredError";
  }
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.CONTACT_FROM &&
      process.env.CONTACT_TO,
  );
}

type SendArgs = {
  subject: string;
  text: string;
  html: string;
  /** The sender's address, so you can just hit reply in your inbox. */
  replyTo?: string;
};

export async function sendEmail({ subject, text, html, replyTo }: SendArgs) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !from || !to) throw new EmailNotConfiguredError();

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text,
      html,
      // Resend spells this snake_case.
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    // Read as text: Resend's error body shape is not worth depending on.
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Resend responded ${response.status}${detail ? `: ${detail.slice(0, 500)}` : ""}`,
    );
  }

  return (await response.json()) as { id: string };
}
