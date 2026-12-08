import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/*
 * Cookie-bound Supabase client for server actions and route handlers: acts as the
 * signed-in visitor (auth.uid()), so RLS and the old site's definer RPCs apply.
 * null when the env isn't set.
 */
export async function supabaseServer() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Read-only during a Server Component render; server actions can write.
        }
      },
    },
  });
}
