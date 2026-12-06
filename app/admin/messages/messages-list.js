"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AdminAccessMessage, AdminFrame, useAdminAccess } from "../admin-auth";
import { formatSubmittedDate } from "../admin-data";

export default function ContactMessages() {
  const access = useAdminAccess();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    if (access.state !== "ready" || !access.client) return undefined;
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      const { data, error: queryError } = await access.client.from("contact_messages")
        .select("id, created_at, name, phone, email, message, is_read")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (queryError) {
        setError("Messages could not be loaded. Check that the contact_messages SQL has been applied.");
        setMessages([]);
      } else setMessages(data ?? []);
      setLoading(false);
    }
    load();
    return () => { active = false; };
  }, [access.client, access.state, reload]);

  async function markRead(message) {
    if (message.is_read) return;
    setUpdating(message.id);
    const { error: updateError } = await access.client.from("contact_messages")
      .update({ is_read: true }).eq("id", message.id);
    if (updateError) setError("This message could not be marked as read. Please try again.");
    else setMessages((current) => current.map((item) => item.id === message.id ? { ...item, is_read: true } : item));
    setUpdating(null);
  }

  if (access.state !== "ready") return <AdminAccessMessage state={access.state} />;

  return (
    <AdminFrame user={access.user}>
      <main className="admin-content">
        <div className="admin-page-heading">
          <div><p className="eyebrow">MR OFURE&apos;S DASHBOARD</p><h1>Contact <em>messages.</em></h1><p>Personal messages from the Vibes Entertainment contact form.</p></div>
          <button className="admin-refresh" type="button" onClick={() => setReload((value) => value + 1)} disabled={loading}><RefreshCw size={17} aria-hidden="true" /> Refresh</button>
        </div>
        {error && <p className="admin-form-error" role="alert">{error}</p>}
        <section className="admin-request-panel" aria-live="polite">
          {loading ? <div className="admin-empty-state"><span className="admin-spinner" /><p>Loading messages…</p></div>
            : messages.length === 0 ? <div className="admin-empty-state"><p className="eyebrow">INBOX CLEAR</p><h2>No messages yet.</h2><p>New contact messages will appear here.</p></div>
              : <div className="admin-request-list">{messages.map((message) => (
                <article className={`admin-message-card${message.is_read ? " is-read" : ""}`} key={message.id}>
                  <div className="admin-request-name"><h2>{message.name}</h2>{!message.is_read && <span className="urgent-badge">NEW</span>}</div>
                  <time dateTime={message.created_at}>{formatSubmittedDate(message.created_at)}</time>
                  <p>{message.phone && <a href={`tel:${message.phone}`}>{message.phone}</a>}{message.phone && message.email && " · "}{message.email && <a href={`mailto:${message.email}`}>{message.email}</a>}</p>
                  <p className="admin-message-body">{message.message}</p>
                  {!message.is_read && <button className="admin-filter" type="button" disabled={updating === message.id} onClick={() => markRead(message)}>{updating === message.id ? "Saving…" : "Mark as read"}</button>}
                </article>
              ))}</div>}
        </section>
      </main>
    </AdminFrame>
  );
}
