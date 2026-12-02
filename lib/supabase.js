"use client";

import { createClient } from "@supabase/supabase-js";

let supabaseClient;

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (!url || !anonKey) return null;

  try {
    new URL(url);
    supabaseClient ??= createClient(url, anonKey);
    return supabaseClient;
  } catch {
    return null;
  }
}
