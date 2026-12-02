"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Disc3 } from "lucide-react";
import { getSupabaseClient } from "../../../lib/supabase";

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Admin sign-in is not configured. Please try again later.");
      return;
    }

    setIsSubmitting(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setError("Those sign-in details could not be verified. Please check them and try again.");
      setIsSubmitting(false);
      return;
    }

    const { data: isAdmin, error: accessError } = await supabase.rpc("is_booking_admin");
    if (accessError || isAdmin !== true) {
      await supabase.auth.signOut();
      setError("This account is not set up for admin access. Ask the project owner to finish the admin setup.");
      setIsSubmitting(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="admin-login-page">
      <header className="admin-login-header">
        <a className="brand" href="/" aria-label="Vibes Entertainment home">
          <span className="brand-mark">V</span>
          <span>VIBES <b>ENTERTAINMENT</b></span>
        </a>
        <a className="text-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to website</a>
      </header>

      <section className="admin-login-card">
        <span className="admin-login-icon"><Disc3 size={26} strokeWidth={1.5} aria-hidden="true" /></span>
        <p className="eyebrow">MR OFURE&apos;S PRIVATE AREA</p>
        <h1>Admin <em>login.</em></h1>
        <p className="admin-login-description">Sign in to manage booking requests.</p>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <button className="button button-gold" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Log in"} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </form>
      </section>
      <footer className="booking-footer">VIBES ENTERTAINMENT <span>·</span> PRIVATE ADMIN</footer>
    </main>
  );
}
