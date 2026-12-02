"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { AdminAccessMessage, AdminFrame, useAdminAccess } from "./admin-auth";
import { BOOKING_STATUSES, formatEventDate, formatSubmittedDate } from "./admin-data";

export default function BookingRequests() {
  const access = useAdminAccess();
  const [filter, setFilter] = useState("All");
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (access.state !== "ready" || !access.client) return undefined;
    let active = true;

    async function loadRequests() {
      setIsLoading(true);
      setError("");
      let query = access.client
        .from("booking_requests")
        .select("id, created_at, full_name, phone, event_type, event_date, event_place, needs, is_urgent, status")
        .order("is_urgent", { ascending: false })
        .order("created_at", { ascending: false });
      if (filter !== "All") query = query.eq("status", filter);

      const { data, error: queryError } = await query;
      if (!active) return;
      if (queryError) {
        setError("Booking requests could not be loaded. Please refresh and try again.");
        setRequests([]);
      } else {
        setRequests(data ?? []);
      }
      setIsLoading(false);
    }

    loadRequests();
    return () => { active = false; };
  }, [access.client, access.state, filter, reload]);

  if (access.state !== "ready") return <AdminAccessMessage state={access.state} />;

  return (
    <AdminFrame user={access.user}>
      <main className="admin-content">
        <div className="admin-page-heading">
          <div>
            <p className="eyebrow">MR OFURE&apos;S DASHBOARD</p>
            <h1>Booking <em>requests.</em></h1>
            <p>Review event details and follow up with each client.</p>
          </div>
          <button className="admin-refresh" type="button" onClick={() => setReload((value) => value + 1)} disabled={isLoading}>
            <RefreshCw size={17} aria-hidden="true" /> Refresh
          </button>
        </div>

        <nav className="admin-filters" aria-label="Filter booking requests by status">
          {["All", ...BOOKING_STATUSES].map((status) => (
            <button
              className={`admin-filter${filter === status ? " is-active" : ""}`}
              type="button"
              key={status}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </nav>

        <section className="admin-request-panel" aria-live="polite">
          {isLoading ? (
            <div className="admin-empty-state"><span className="admin-spinner" /><p>Loading booking requests…</p></div>
          ) : error ? (
            <div className="admin-empty-state"><p className="admin-form-error">{error}</p><button className="button button-outline" type="button" onClick={() => setReload((value) => value + 1)}>Try again</button></div>
          ) : requests.length === 0 ? (
            <div className="admin-empty-state"><p className="eyebrow">NOTHING TO REVIEW</p><h2>No {filter === "All" ? "booking requests" : `${filter.toLowerCase()} requests`} yet.</h2><p>New enquiries will appear here.</p></div>
          ) : (
            <div className="admin-request-list">
              {requests.map((request) => (
                <Link className="admin-request-card" href={`/admin/${request.id}`} key={request.id}>
                  <div className="admin-request-main">
                    <div className="admin-request-name">
                      <h2>{request.full_name}</h2>
                      {request.is_urgent && <span className="urgent-badge">URGENT</span>}
                    </div>
                    <p>{request.event_type} <span>·</span> {formatEventDate(request.event_date)}</p>
                    <p className="admin-request-place">{request.event_place}</p>
                    <p className="admin-request-needs">{request.needs?.length ? request.needs.join(" · ") : "Service not specified"}</p>
                  </div>
                  <div className="admin-request-meta">
                    <span className={`status-badge status-${request.status.toLowerCase().replaceAll(" ", "-")}`}>{request.status}</span>
                    <time dateTime={request.created_at}>Received {formatSubmittedDate(request.created_at)}</time>
                    <span className="admin-open-link">View request <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </AdminFrame>
  );
}
