"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { safeNext } from "@/lib/safe-next";
import { announceSignIn, supabaseBrowser } from "@/lib/supabase/browser";

type Mode = "login" | "signup";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(
    params.get("error") === "link" ? { ok: false, text: "That link has expired. Try again." } : null,
  );

  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <p className="mt-6 text-[14px] text-[var(--muted-foreground)]">Accounts aren&apos;t switched on yet.</p>;
  }
  const callback = () => `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  const offline = () => {
    setBusy(false);
    setMsg({ ok: false, text: "Couldn't connect. Check your internet and try again." });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const sb = await supabaseBrowser().catch(() => null);
    if (!sb) return offline();
    const { data, error } =
      mode === "login"
        ? await sb.auth.signInWithPassword({ email, password })
        : await sb.auth.signUp({ email, password, options: { emailRedirectTo: callback() } });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: error.message });
    // Sign-up with email confirmation on returns no session yet.
    if (!data.session) return setMsg({ ok: true, text: "Check your inbox to confirm your email." });
    announceSignIn();
    router.replace(next);
    router.refresh();
  }

  async function sendLink() {
    if (!email) return setMsg({ ok: false, text: "Type your email first." });
    setBusy(true);
    const sb = await supabaseBrowser().catch(() => null);
    if (!sb) return offline();
    const { error } = await sb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: callback(), shouldCreateUser: false },
    });
    setBusy(false);
    setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Sign-in link sent. Check your inbox." });
  }

  return (
    <form onSubmit={submit} onFocus={() => void supabaseBrowser().catch(() => {})} className="mt-6 space-y-3">
      <div className="flex gap-2" role="tablist">
        {(["login", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`pn-chip px-3 py-1 text-[13px] ${mode === m ? "pn-chip-selected" : ""}`}
          >
            {m === "login" ? "Log in" : "Sign up"}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="text-[13px] font-semibold">Email</span>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="pn-input mt-1 h-11 w-full px-3 text-[16px]"
        />
      </label>
      <label className="block">
        <span className="text-[13px] font-semibold">Password</span>
        <input
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pn-input mt-1 h-11 w-full px-3 text-[16px]"
        />
      </label>
      <button type="submit" disabled={busy} className="pn-btn-primary h-11 w-full text-[14px] disabled:opacity-60">
        {busy ? "One sec…" : mode === "login" ? "Log in" : "Create account"}
      </button>
      {mode === "login" && (
        <button type="button" onClick={sendLink} disabled={busy} className="block text-[13px] text-[var(--muted-foreground)] underline underline-offset-2">
          Forgot password? Email me a sign-in link
        </button>
      )}
      <p role="status" aria-live="polite" className={`min-h-5 text-[13px] ${msg?.ok ? "text-[var(--foreground)]" : "text-[#c0392b]"}`}>
        {msg?.text}
      </p>
    </form>
  );
}
