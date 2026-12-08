"use client";

import { useEffect, useState } from "react";

import { supabaseBrowser } from "@/lib/supabase/browser";

/** The signed-in visitor. undefined while loading, null when signed out (or accounts aren't configured). */
export type Viewer = { id: string; username: string | null } | null;

const usernames = new Map<string, Promise<string | null>>();
const usernameFor = (id: string) => {
  if (!usernames.has(id)) {
    const sb = supabaseBrowser()!;
    usernames.set(
      id,
      Promise.resolve(sb.from("profiles").select("username").eq("id", id).maybeSingle()).then(
        ({ data }) => (data?.username as string | undefined) ?? null,
      ),
    );
  }
  return usernames.get(id)!;
};

export function useViewer(): Viewer | undefined {
  // No accounts configured → signed out from the start.
  const [viewer, setViewer] = useState<Viewer | undefined>(() =>
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? undefined : null,
  );
  useEffect(() => {
    const sb = supabaseBrowser();
    if (!sb) return;
    // INITIAL_SESSION fires straight away, then every sign-in / sign-out.
    const { data } = sb.auth.onAuthStateChange((_event, session) => {
      const id = session?.user.id;
      if (!id) return setViewer(null);
      setViewer({ id, username: null });
      void usernameFor(id).then((username) => setViewer((v) => (v?.id === id ? { id, username } : v)));
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return viewer;
}
