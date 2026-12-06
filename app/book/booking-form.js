"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getSupabaseClient } from "../../lib/supabase";

const requiredFields = [
  ["fullName", "Please enter your full name."],
  ["phone", "Please enter your phone number."],
  ["eventType", "Please choose an event type."],
  ["eventDate", "Please choose your event date."],
  ["eventPlace", "Please enter where your event will take place."],
];

const musicStyles = ["Afrobeats", "Highlife", "Gospel", "Amapiano", "Old school", "Other"];

export default function BookingForm() {
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors = {};

    for (const [field, message] of requiredFields) {
      if (!String(formData.get(field) ?? "").trim()) nextErrors[field] = message;
    }

    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length > 0) return;

    const supabase = getSupabaseClient();
    if (!supabase) {
      setSubmitError("The booking form is not connected yet. Please try again later.");
      return;
    }

    setIsSubmitting(true);
    const eventDate = String(formData.get("eventDate") ?? "");
    const lagosToday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Lagos",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    const daysUntilEvent = Math.floor(
      (Date.parse(`${eventDate}T00:00:00Z`) - Date.parse(`${lagosToday}T00:00:00Z`)) / 86_400_000,
    );

    try {
      const booking = {
        full_name: String(formData.get("fullName") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        event_type: String(formData.get("eventType") ?? ""),
        event_date: eventDate,
        event_place: String(formData.get("eventPlace") ?? "").trim(),
        needs: formData.getAll("needs").map(String),
        notes: String(formData.get("notes") ?? "").trim(),
        entrance_song: String(formData.get("entranceSong") ?? "").trim(),
        first_dance: String(formData.get("firstDance") ?? "").trim(),
        must_play: String(formData.get("mustPlay") ?? "").trim(),
        do_not_play: String(formData.get("doNotPlay") ?? "").trim(),
        music_styles: formData.getAll("musicStyles").map(String),
        is_urgent: daysUntilEvent < 7,
      };
      const { data: requestId, error } = await supabase.rpc("submit_booking_request", { p_request: booking });

      if (error) throw error;
      await fetch("/api/booking-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...booking, request_id: requestId }),
      }).catch(() => {});
      window.location.assign("/book/thanks");
    } catch {
      setSubmitError("We couldn’t send your request. Please try again in a little while.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function clearError(field) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function fieldError(field) {
    return errors[field] ? <span className="field-error" id={`${field}-error`}>{errors[field]}</span> : null;
  }

  function fieldProps(field) {
    return {
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
      onChange: () => clearError(field),
    };
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <div className="form-section-heading"><span>01</span><div><h2>The essentials</h2><p>Start with the details we need to get back to you.</p></div></div>

        <div className="form-field">
          <label htmlFor="fullName">Full name <span>*</span></label>
          <input id="fullName" name="fullName" autoComplete="name" placeholder="Your name" {...fieldProps("fullName")} />
          {fieldError("fullName")}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone number <span>*</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="The best number to reach you" {...fieldProps("phone")} />
          {fieldError("phone")}
        </div>

        <div className="form-field">
          <label htmlFor="eventType">Type of event <span>*</span></label>
          <select id="eventType" name="eventType" defaultValue="" {...fieldProps("eventType")}>
            <option value="" disabled>Choose an event type</option>
            <option value="Wedding">Wedding</option>
            <option value="Birthday">Birthday</option>
            <option value="Concert">Concert</option>
            <option value="Other">Other</option>
          </select>
          {fieldError("eventType")}
        </div>

        <div className="form-field">
          <label htmlFor="eventDate">Event date <span>*</span></label>
          <input id="eventDate" name="eventDate" type="date" {...fieldProps("eventDate")} />
          <span className="field-hint">Events in less than 7 days are marked urgent.</span>
          {fieldError("eventDate")}
        </div>

        <div className="form-field">
          <label htmlFor="eventPlace">Event place <span>*</span></label>
          <input id="eventPlace" name="eventPlace" placeholder="Venue or area" {...fieldProps("eventPlace")} />
          {fieldError("eventPlace")}
        </div>

        <fieldset className="form-field form-options">
          <legend>What do you need?</legend>
          <div className="check-grid">
            {[
              ["DJ", "DJ"],
              ["MC", "MC"],
              ["DJ + MC", "DJ + MC together"],
              ["Sound rental", "Sound rental"],
            ].map(([value, label]) => (
              <label className="check-option" key={value}><input type="checkbox" name="needs" value={value} /><span>{label}</span></label>
            ))}
          </div>
        </fieldset>

        <div className="form-field">
          <label htmlFor="notes">Anything else we should know?</label>
          <textarea id="notes" name="notes" rows="4" placeholder="A few details about the plans..." />
        </div>
      </div>

      <div className="form-section music-form-section">
        <div className="form-section-heading"><span>02</span><div><h2>Your music <span className="optional-label">Optional</span></h2><p>Share any music requests you have. You can leave this section blank. Your choices help Mr Ofure plan; he will confirm the final list with you.</p></div></div>

        <div className="form-field">
          <label htmlFor="entranceSong">Entrance song</label>
          <input id="entranceSong" name="entranceSong" placeholder="Song title and artist, if you know them" />
        </div>
        <div className="form-field">
          <label htmlFor="firstDance">First dance or special moment songs</label>
          <textarea id="firstDance" name="firstDance" rows="3" placeholder="Add any songs for special moments" />
        </div>
        <div className="form-field">
          <label htmlFor="mustPlay">Songs you must hear</label>
          <textarea id="mustPlay" name="mustPlay" rows="3" placeholder="List songs or artists" />
        </div>
        <div className="form-field">
          <label htmlFor="doNotPlay">Songs you do NOT want</label>
          <textarea id="doNotPlay" name="doNotPlay" rows="3" placeholder="List songs or artists" />
        </div>
        <fieldset className="form-field form-options">
          <legend>Music styles you enjoy</legend>
          <div className="check-grid music-style-grid">
            {musicStyles.map((style) => (
              <label className="check-option" key={style}><input type="checkbox" name="musicStyles" value={style} /><span>{style}</span></label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="form-submit-area">
        <p>Your date is only confirmed by Mr Ofure after the deposit is paid.</p>
        {submitError && <p className="submit-error" role="alert">{submitError}</p>}
        <button className="button button-gold" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send request"} <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <span className="required-note">* Required fields</span>
      </div>
    </form>
  );
}
