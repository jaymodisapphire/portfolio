"use server";

import { Resend } from "resend";

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactActionResult {
  status: "success" | "error";
  message: string;
  fieldErrors?: {
    name?: string;
    email?: string;
    message?: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(
  payload: ContactPayload
): Promise<ContactActionResult> {
  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const subject = payload.subject?.trim() || "Portfolio Inquiry";
  const message = payload.message?.trim() ?? "";

  const fieldErrors: ContactActionResult["fieldErrors"] = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message (10–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message:
        "Contact email delivery is not configured yet (missing RESEND_API_KEY). Please reach out directly via jaymodi993@gmail.com.",
    };
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Jay Modi Portfolio <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL || "jaymodi993@gmail.com";

  try {
    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h2 style="margin-bottom: 16px; color: #065f46;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="white-space: normal;">${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend delivery error:", error);
      return {
        status: "error",
        message:
          error.message ||
          "Unable to send message right now. Please try again or email jaymodi993@gmail.com directly.",
      };
    }

    return {
      status: "success",
      message: "Message sent! Thanks for reaching out — I'll get back to you soon.",
    };
  } catch (err) {
    console.error("Unexpected contact action error:", err);
    return {
      status: "error",
      message:
        "Something went wrong while sending your message. Please try again shortly.",
    };
  }
}
