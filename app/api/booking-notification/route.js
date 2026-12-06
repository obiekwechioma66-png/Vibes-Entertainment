import { emailRow, sendNotification } from "../../../lib/server/email";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const data = await request.json();
    const required = ["full_name", "phone", "event_type", "event_date", "event_place", "request_id"];
    if (required.some((key) => !String(data?.[key] ?? "").trim())) {
      return Response.json({ error: "Invalid booking request." }, { status: 400 });
    }

    const fullName = String(data.full_name).trim().slice(0, 160);
    const phone = String(data.phone).trim().slice(0, 80);
    const eventType = String(data.event_type).trim().slice(0, 80).replace(/[\r\n]+/g, " ");
    const eventDate = String(data.event_date).trim();
    const eventPlace = String(data.event_place).trim().slice(0, 240).replace(/[\r\n]+/g, " ");
    const requestId = String(data.request_id).trim();
    if (!/^[0-9a-f-]{36}$/i.test(requestId) || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || !fullName || !phone || !eventType || !eventPlace) {
      return Response.json({ error: "Invalid booking request." }, { status: 400 });
    }
    if (Number.isNaN(new Date(`${eventDate}T00:00:00Z`).getTime())) return Response.json({ error: "Invalid event date." }, { status: 400 });
    const lagosToday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit",
    }).format(new Date());
    const urgent = Date.parse(`${data.event_date}T00:00:00Z`) - Date.parse(`${lagosToday}T00:00:00Z`) < 7 * 86_400_000;
    const needs = Array.isArray(data.needs) ? data.needs.filter((item) => typeof item === "string").map((item) => item.trim().slice(0, 80)).slice(0, 10).join(", ") : "Not specified";
    const styles = Array.isArray(data.music_styles) ? data.music_styles.filter((item) => typeof item === "string").map((item) => item.trim().slice(0, 80)).slice(0, 20).join(", ") : "Not specified";
    const subject = `${urgent ? "URGENT: " : ""}New booking request: ${eventType}, ${eventDate}, ${eventPlace}`.slice(0, 250);
    const rows = [
      emailRow("Name", fullName), emailRow("Phone", phone),
      emailRow("Event type", eventType), emailRow("Date", eventDate),
      emailRow("Place", eventPlace), emailRow("What they need", needs),
      emailRow("Notes", String(data.notes ?? "").trim().slice(0, 5000)), emailRow("Entrance song", String(data.entrance_song ?? "").trim().slice(0, 500)),
      emailRow("First dance / special moments", String(data.first_dance ?? "").trim().slice(0, 2000)),
      emailRow("Must-play songs", String(data.must_play ?? "").trim().slice(0, 2000)), emailRow("Do-not-play songs", String(data.do_not_play ?? "").trim().slice(0, 2000)),
      emailRow("Music styles", styles),
    ].join("");
    const adminUrl = `https://vibes-entertainment.vercel.app/admin/${encodeURIComponent(requestId)}`;

    await sendNotification({
      subject,
      html: `<div style="font:16px Arial,sans-serif;color:#171717"><h2>New booking request</h2><table style="border-collapse:collapse">${rows}</table><p><a href="${adminUrl}">View this request in the admin page</a></p><p>The date is only confirmed by Mr Ofure after the deposit is paid.</p></div>`,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Booking notification email failed.", error);
    return Response.json({ ok: false }, { status: 200 });
  }
}
