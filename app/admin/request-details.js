"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone, Save } from "lucide-react";
import { AdminAccessMessage, AdminFrame, useAdminAccess } from "./admin-auth";
import { BOOKING_STATUSES, formatEventDate, formatSubmittedDate, getWhatsAppNumber } from "./admin-data";

function Detail({ label, children }) {
  return <div className="admin-detail"><dt>{label}</dt><dd>{children || "Not provided"}</dd></div>;
}

export default function BookingRequestDetails() {
  const params = useParams();
  const requestId = Array.isArray(params.id) ? params.id[0] : params.id;
  const access = useAdminAccess();
  const [request, setRequest] = useState(null);
  const [status, setStatus] = useState("New");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (access.state !== "ready" || !access.client || !requestId) return undefined;
    let active = true;

    async function loadRequest() {
      setIsLoading(true);
      setError("");
      const { data, error: queryError } = await access.client
        .from("booking_requests")
        .select("*")
        .eq("id", requestId)
        .maybeSingle();
      if (!active) return;
      if (queryError) {
        setError("This booking request could not be loaded. Please refresh and try again.");
      } else if (!data) {
        setError("This booking request could not be found.");
      } else {
        setRequest(data);
        setStatus(data.status);
      }
      setIsLoading(false);
    }

    loadRequest();
    return () => { active = false; };
  }, [access.client, access.state, requestId]);

  async function saveStatus(event) {
    event.preventDefault();
    if (!access.client || !request) return;
    setIsSaving(true);
    setError("");
    setNotice("");
    const { error: updateError } = await access.client
      .from("booking_requests")
      .update({ status })
      .eq("id", request.id);
    if (updateError) {
      setError("The status could not be saved. Please try again.");
    } else {
      setRequest((current) => ({ ...current, status }));
      setNotice("Status saved.");
    }
    setIsSaving(false);
  }

  if (access.state !== "ready") return <AdminAccessMessage state={access.state} />;

  const phone = request?.phone ?? "";
  const phoneDigits = phone.replace(/[^\d+]/g, "");
  const whatsappNumber = getWhatsAppNumber(phone);

  return (
    <AdminFrame user={access.user}>
      <main className="admin-content admin-detail-content">
        <Link className="admin-back-link" href="/admin"><ArrowLeft size={16} aria-hidden="true" /> All booking requests</Link>
        {isLoading ? (
          <div className="admin-request-panel admin-empty-state"><span className="admin-spinner" /><p>Loading request details…</p></div>
        ) : error && !request ? (
          <div className="admin-request-panel admin-empty-state"><p className="admin-form-error">{error}</p><Link className="button button-outline" href="/admin">Back to requests</Link></div>
        ) : request ? (
          <>
            <div className="admin-page-heading admin-detail-heading">
              <div>
                <p className="eyebrow">BOOKING REQUEST</p>
                <div className="admin-request-name"><h1>{request.full_name}</h1>{request.is_urgent && <span className="urgent-badge">URGENT</span>}</div>
                <p>{request.event_type} <span>·</span> {formatEventDate(request.event_date)} <span>·</span> {request.event_place}</p>
              </div>
              <div className="admin-contact-actions">
                {phoneDigits && <a className="button button-outline" href={`tel:${phoneDigits}`}><Phone size={17} aria-hidden="true" /> Call</a>}
                {whatsappNumber && <a className="button button-gold" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>}
              </div>
            </div>

            <div className="admin-detail-layout">
              <section className="admin-request-panel admin-detail-panel">
                <div className="admin-panel-heading"><h2>Event details</h2><time dateTime={request.created_at}>Received {formatSubmittedDate(request.created_at)}</time></div>
                <dl className="admin-detail-grid">
                  <Detail label="Full name">{request.full_name}</Detail>
                  <Detail label="Phone number">{phone}</Detail>
                  <Detail label="Type of event">{request.event_type}</Detail>
                  <Detail label="Event date">{formatEventDate(request.event_date)}</Detail>
                  <Detail label="Event place">{request.event_place}</Detail>
                  <Detail label="What they need">{request.needs?.length ? request.needs.join(", ") : "Not specified"}</Detail>
                  <Detail label="Notes">{request.notes}</Detail>
                </dl>
              </section>

              <section className="admin-request-panel admin-detail-panel music-requests-panel">
                <div className="admin-panel-heading"><h2>Music requests</h2></div>
                <dl className="admin-detail-grid">
                  <Detail label="Entrance song">{request.entrance_song}</Detail>
                  <Detail label="First dance or special moments">{request.first_dance}</Detail>
                  <Detail label="Songs they must hear">{request.must_play}</Detail>
                  <Detail label="Songs to avoid">{request.do_not_play}</Detail>
                  <Detail label="Music styles">{request.music_styles?.length ? request.music_styles.join(", ") : "Not specified"}</Detail>
                </dl>
                <p className="admin-music-note">Music choices help Mr Ofure plan. He will confirm the final list with the client.</p>
              </section>

              <section className="admin-request-panel admin-detail-panel admin-status-panel">
                <div className="admin-panel-heading"><h2>Request status</h2><span className={`status-badge status-${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span></div>
                <form className="admin-status-form" onSubmit={saveStatus}>
                  <label htmlFor="request-status">Update status</label>
                  <select id="request-status" value={status} onChange={(event) => setStatus(event.target.value)}>
                    {BOOKING_STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  {error && <p className="admin-form-error" role="alert">{error}</p>}
                  {notice && <p className="admin-form-success" role="status">{notice}</p>}
                  <button className="button button-gold" type="submit" disabled={isSaving || status === request.status}>
                    {isSaving ? "Saving…" : "Save status"} <Save size={17} aria-hidden="true" />
                  </button>
                  <p>Status changes are managed by Mr Ofure. A date is only confirmed after the deposit is paid.</p>
                </form>
              </section>
            </div>
          </>
        ) : null}
      </main>
    </AdminFrame>
  );
}
