"use client";

import { useState } from "react";

export default function ContactForm() {
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSending(true);
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(["name", "phone", "email", "message", "website"].map((field) => [field, form.get(field)]));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t send your message. Please try again.");
      setSent(true);
      event.currentTarget.reset();
    } catch (submitError) {
      setError(submitError.message || "We couldn’t send your message. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  if (sent) return <div className="contact-success" role="status"><span className="thanks-mark">✓</span><h2>Message sent.</h2><p>Mr Ofure will contact you.</p></div>;

  return (
    <form className="contact-form booking-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Name <span>*</span></label>
        <input id="contact-name" name="name" autoComplete="name" maxLength={120} required />
      </div>
      <div className="form-field">
        <label htmlFor="contact-phone">Phone</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={80} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} />
        <span className="field-hint">Provide at least a phone number or email address.</span>
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message <span>*</span></label>
        <textarea id="contact-message" name="message" rows={6} maxLength={5000} required />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="submit-error" role="alert">{error}</p>}
      <button className="button button-gold contact-submit" type="submit" disabled={isSending}>
        {isSending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
