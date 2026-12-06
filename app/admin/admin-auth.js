"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { getSupabaseClient } from "../../lib/supabase";

export function useAdminAccess() {
  const router = useRouter();
  const [access, setAccess] = useState({ state: "checking", client: null, user: null });

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAccess({ state: "not-configured", client: null, user: null });
      return undefined;
    }

    let active = true;
    async function checkSession() {
      const { data, error } = await supabase.auth.getSession();
      if (!active) return;
      if (error) {
        setAccess({ state: "error", client: null, user: null });
        return;
      }
      if (!data.session) {
        setAccess({ state: "signed-out", client: supabase, user: null });
        router.replace("/admin/login");
        return;
      }

      const { data: isAdmin, error: accessError } = await supabase.rpc("is_booking_admin");
      if (!active) return;
      if (accessError || isAdmin !== true) {
        setAccess({ state: "forbidden", client: supabase, user: data.session.user });
        return;
      }
      setAccess({ state: "ready", client: supabase, user: data.session.user });
    }

    checkSession();
    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && active) {
        setAccess({ state: "signed-out", client: supabase, user: null });
        router.replace("/admin/login");
      }
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  return access;
}

export function AdminFrame({ children, user }) {
  const router = useRouter();

  async function signOut() {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <a className="brand" href="/" aria-label="Vibes Entertainment home">
          <span className="brand-mark">V</span>
          <span>VIBES <b>ENTERTAINMENT</b></span>
        </a>
        <div className="admin-header-actions">
          {user?.email && <span className="admin-user-email">{user.email}</span>}
          <button className="admin-logout" type="button" onClick={signOut}><LogOut size={17} aria-hidden="true" /> Log out</button>
        </div>
      </header>
      <nav className="admin-tabs" aria-label="Admin sections">
        <Link href="/admin">Booking requests</Link>
        <Link href="/admin/messages">Messages</Link>
      </nav>
      {children}
      <footer className="admin-footer">VIBES ENTERTAINMENT <span>·</span> PRIVATE ADMIN</footer>
    </div>
  );
}

export function AdminAccessMessage({ state }) {
  if (state === "checking" || state === "signed-out") {
    return <main className="admin-access-state"><span className="admin-spinner" /><p>Checking secure access…</p></main>;
  }

  const message = state === "not-configured"
    ? "The Supabase connection is not configured for this site."
    : state === "forbidden"
      ? "This account does not have permission to view booking requests."
      : "We could not verify your admin access. Please sign in again.";

  return (
    <main className="admin-access-state">
      <span className="admin-access-icon"><ShieldCheck size={24} aria-hidden="true" /></span>
      <h1>Admin access needed</h1>
      <p>{message}</p>
      <a className="button button-outline" href="/admin/login"><ArrowLeft size={17} aria-hidden="true" /> Go to admin login</a>
    </main>
  );
}
