import "server-only";

/*
 * Tiny Supabase REST client (site counters, blog posts). See supabase/site_counters.sql.
 * Server-only: uses the secret key, sent on the `apikey` header as Supabase requires
 * for sb_secret_ keys. Returns null when env isn't set, so the UI can hide the count.
 */

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SECRET_KEY;

export async function rest(path: string, init?: RequestInit) {
  if (!URL_ || !KEY) return null;
  const res = await fetch(`${URL_}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: { apikey: KEY, "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  return res.json();
}

export async function readCounter(key: string): Promise<number | null> {
  const rows = (await rest(`site_counters?key=eq.${encodeURIComponent(key)}&select=value`)) as
    | { value: number }[]
    | null;
  return rows ? (rows[0]?.value ?? 0) : null;
}

export async function bumpCounter(key: string): Promise<number | null> {
  const value = (await rest("rpc/bump_counter", { method: "POST", body: JSON.stringify({ counter_key: key }) })) as
    | number
    | null;
  return value;
}
