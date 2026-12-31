"use server";

import { headers } from "next/headers";
import { EmailNotConfiguredError, isEmailConfigured, sendEmail } from "@/lib/email";
import type { ContactState } from "@/lib/contact-types";
import { tooManyAttempts } from "@/lib/rate-limit";


const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Hidden field. Humans leave it empty; naive bots fill everything in.
  const honeypot = String(formData.get("company") ?? "").trim();

  const values = { name, email, message };

  if (honeypot) {
    // Pretend it worked. Telling a bot it was caught only helps the bot.
    return { status: "success", message: "Thanks, I'll be in touch shortly." };
  }

  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Please tell me your name.";
  if (name.length > 100) errors.name = "That name is a little too long.";
  if (!EMAIL_RE.test(email)) errors.email = "That doesn't look like an email address.";
  if (email.length > 200) errors.email = "That email address is too long.";
  if (message.length < 20)
    errors.message = "A sentence or two about the project, so I can reply usefully.";
  if (message.length > 5000) errors.message = "Please keep it under 5000 characters.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // Throttle per client IP (best effort — see lib/rate-limit.ts).
  const headerList = await headers();
  // cf-connecting-ip first: Cloudflare sets it, so a visitor cannot forge it the
  // way they can prepend to x-forwarded-for. The others cover local runs.
  const ip =
    headerList.get("cf-connecting-ip") ||
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  if (tooManyAttempts(ip)) {
    return {
      status: "error",
      message: "That's a few messages in a short time. Try again a bit later, or email me directly.",
      values,
    };
  }

  if (!isEmailConfigured()) {
    // Loud on purpose. Better a visible gap than a form that silently eats leads.
    console.error(
      "[contact] Email provider not configured — message NOT delivered.\n" +
        "Set RESEND_API_KEY, CONTACT_FROM and CONTACT_TO. See README → 'Contact form'.\n",
      { name, email, length: message.length },
    );
    return {
      status: "error",
      message:
        "The contact form isn't hooked up to an email provider yet, so this didn't send. Please email me directly for now.",
      values,
    };
  }

  try {
    await sendEmail({
      subject: `Portfolio enquiry — ${name}`,
      replyTo: email,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6">
          <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
          <hr style="border:none;border-top:1px solid #e4e1d8;margin:16px 0" />
          <div style="white-space:pre-wrap">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return { status: "success", message: "Thanks, I'll be in touch shortly." };
  } catch (error) {
    if (error instanceof EmailNotConfiguredError) {
      console.error("[contact]", error.message);
    } else {
      console.error("[contact] Failed to send:", error);
    }
    return {
      status: "error",
      message: "Something went wrong sending that. Please email me directly instead.",
      values,
    };
  }
}
