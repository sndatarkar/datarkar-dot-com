import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to save your game streaks and like tweets.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <section className="section-band mt-3 px-4 py-10 sm:px-5">
      <div className="mx-auto w-full max-w-sm">
        <h1 className="font-display text-[30px] leading-tight">Hey, welcome in.</h1>
        <p className="mt-1 text-[14px] text-[var(--muted-foreground)]">
          One account keeps your game streaks on every device and lets you like tweets. Same login as the old site.
        </p>
        {/* useSearchParams needs a Suspense boundary under cacheComponents. */}
        <Suspense fallback={<div className="mt-6 h-72" />}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
