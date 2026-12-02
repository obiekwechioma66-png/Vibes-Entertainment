"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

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

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors = {};

    for (const [field, message] of requiredFields) {
      if (!String(formData.get(field) ?? "").trim()) nextErrors[field] = message;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      window.location.assign("/book/thanks");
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
        <div className="form-section-heading"><span>02</span><div><h2>Your music</h2><p>Your music choices help Mr Ofure plan. He will confirm the final list with you.</p></div></div>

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
        <button className="button button-gold" type="submit">Send request <ArrowUpRight size={18} aria-hidden="true" /></button>
        <span className="required-note">* Required fields</span>
      </div>
    </form>
  );
}
