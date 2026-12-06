import { createClient } from "@supabase/supabase-js";
import { emailRow, sendNotification } from "../../../lib/server/email";

export const runtime = "nodejs";
const WINDOW_MS = 60 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const submissions = new Map();

function requestIp(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

function clean(value, maxLength) {
  return String(value ?? "").trim().slice(0, maxLength);
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (clean(body?.website, 200)) return Response.json({ ok: true });
    const name = clean(body?.name, 120);
    const phone = clean(body?.phone, 80);
    const email = clean(body?.email, 254).toLowerCase();
    const message = clean(body?.message, 5000);
    const validEmail = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || (!phone && !email) || !validEmail || !message) {
      return Response.json({ error: "Please add your name, a valid phone number or email, and a message." }, { status: 400 });
    }
    if (isRateLimited(requestIp(request))) {
      return Response.json({ error: "You’ve reached the message limit. Please try again later." }, { status: 429 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const key = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();
    if (!url || !key) return Response.json({ error: "The contact form is temporarily unavailable. Please try again later." }, { status: 503 });

    const supabase = createClient(url, key);
    const { error: insertError } = await supabase.from("contact_messages").insert({ name, phone, email, message });
    if (insertError) {
      console.error("Contact message could not be saved.", insertError);
      return Response.json({ error: "Your message could not be saved. Please try again." }, { status: 503 });
    }

    try {
      await sendNotification({
        subject: `New message from ${name.replace(/[\r\n]+/g, " ")}`.slice(0, 200),
        replyTo: email || undefined,
        html: `<div style="font:16px Arial,sans-serif;color:#171717"><h2>New contact message</h2><table style="border-collapse:collapse">${emailRow("Name", name)}${emailRow("Phone", phone)}${emailRow("Email", email)}${emailRow("Message", message)}</table></div>`,
      });
    } catch (error) {
      console.error("Contact notification email failed.", error);
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact submission failed.", error);
    return Response.json({ error: "We couldn’t send your message. Please try again." }, { status: 400 });
  }
}
