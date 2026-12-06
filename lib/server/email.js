import { Resend } from "resend";

const DEFAULT_FROM = "Vibes Entertainment <onboarding@resend.dev>";

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

export function plainText(value) {
  return String(value ?? "").trim() || "Not provided";
}

export async function sendNotification({ subject, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.NOTIFY_EMAIL?.trim();
  if (!apiKey || !to) throw new Error("Email notification environment is not configured.");

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
  if (result.error) throw new Error(result.error.message || "Resend rejected the email.");
}

export function emailRow(label, value) {
  return `<tr><th align="left" style="padding:8px 12px;color:#77621c">${escapeHtml(label)}</th><td style="padding:8px 12px;white-space:pre-wrap">${escapeHtml(plainText(value))}</td></tr>`;
}
