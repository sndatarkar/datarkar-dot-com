import type { SupabaseClient } from "@supabase/supabase-js";

/*
 * Browser Supabase client for visitor accounts (login, likes, game stats).
 * Public URL + publishable/anon key only; RLS guards every table.
 * Loaded on demand: the library is ~68 KB gzipped, and signed-out visitors never need it.
 * null when the env isn't set, so account UI can hide itself.
 */
let client: Promise<SupabaseClient | null> | undefined;

export function supabaseBrowser(): Promise<SupabaseClient | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return Promise.resolve(null);
  client ??= import("@supabase/ssr").then(
    ({ createBrowserClient }) => createBrowserClient(url, key),
    (e) => {
      client = undefined; // a failed chunk load may be retried
      throw e;
    },
  );
  return client;
}

const SIGNED_IN_EVENT = "sd-signed-in";

/** Whether this browser holds a session cookie (sb-<ref>-auth-token, possibly chunked as .0, .1). */
export const hasSessionCookie = () => /(?:^|; )sb-[^=;]*-auth-token(?:\.\d+)?=/.test(document.cookie);

/** Call after a client-side sign-in, so useViewer picks the session up without a reload. */
export const announceSignIn = () => window.dispatchEvent(new Event(SIGNED_IN_EVENT));

export function onSignIn(callback: () => void) {
  window.addEventListener(SIGNED_IN_EVENT, callback);
  return () => window.removeEventListener(SIGNED_IN_EVENT, callback);
}
