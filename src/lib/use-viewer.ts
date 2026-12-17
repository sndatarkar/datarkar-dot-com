"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { hasSessionCookie, onSignIn, supabaseBrowser } from "@/lib/supabase/browser";

/** The signed-in visitor. undefined while loading, null when signed out (or accounts aren't configured). */
export type Viewer = { id: string; username: string | null } | null;

const usernames = new Map<string, Promise<string | null>>();
const usernameFor = (id: string) => {
  if (!usernames.has(id)) {
    usernames.set(
      id,
      supabaseBrowser()
        .then((sb) => sb!.from("profiles").select("username").eq("id", id).maybeSingle())
        .then(({ data }) => (data?.username as string | undefined) ?? null),
    );
  }
  return usernames.get(id)!;
};

export function useViewer(): Viewer | undefined {
  // No session cookie → signed out, known without loading Supabase (and prerendered that way).
  // ponytail: a sign-in from another tab shows up on the next load, not live.
  const maybeSignedIn = useSyncExternalStore(onSignIn, hasSessionCookie, () => false);
  const [viewer, setViewer] = useState<Viewer | undefined>(undefined);

  useEffect(() => {
    if (!maybeSignedIn) return;
    let live = true;
    let unsubscribe: (() => void) | undefined;
    supabaseBrowser()
      .then((sb) => {
        if (!live) return;
        if (!sb) return setViewer(null);
        // INITIAL_SESSION fires straight away, then every sign-in / sign-out.
        const { data } = sb.auth.onAuthStateChange((_event, session) => {
          const id = session?.user.id;
          if (!id) return setViewer(null);
          setViewer((v) => (v?.id === id ? v : { id, username: null }));
          void usernameFor(id).then((username) => setViewer((v) => (v?.id === id ? { id, username } : v)));
        });
        unsubscribe = () => data.subscription.unsubscribe();
      })
      .catch(() => live && setViewer(null));
    return () => {
      live = false;
      unsubscribe?.();
    };
  }, [maybeSignedIn]);

  return maybeSignedIn ? viewer : null;
}
