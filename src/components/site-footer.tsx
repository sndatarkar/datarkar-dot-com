"use client";

import { DitherEarthFooter } from "@/components/dither-earth-footer";
import { footerQuote, site } from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";

export function SiteFooter() {
  const words = footerQuote.text.split(" ");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="section-band relative mb-4 pt-12">
      {/* Staggered quote in Poppins */}
      <div className="mx-auto max-w-md px-5 text-center">
        <p className="font-display text-[26px] leading-snug text-[var(--foreground)]">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="quote-word mr-1.5 last:mr-0"
              style={{ ["--word-delay" as string]: `${idx * 75}ms` }}
            >
              {word}
            </span>
          ))}
        </p>
        <p className="mt-3 font-mono text-[10.5px] tracking-[0.14em] text-[var(--muted-foreground)]">
          — {footerQuote.author}
        </p>

        {/* Live presence strip + GitHub & X */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="relative flex size-8 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] font-mono text-[10px] font-bold text-[var(--foreground)]">
              TW
              <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-[#4AB765] ring-2 ring-[var(--background)]" />
            </div>
            <div className="leading-tight">
              <p className="text-[11.5px] font-semibold text-[var(--foreground)]">
                {footerQuote.activityTitle}
              </p>
              <p className="max-w-[205px] truncate text-[10.5px] text-[var(--muted-foreground)]">
                {footerQuote.activitySub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10.5px] text-[var(--muted-foreground)]">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:underline hover:underline-offset-2"
            >
              <span className="inline-block size-1.5 rounded-full bg-[#4AB765]" />
              {site.githubHandle}
            </a>
            <a
              href="https://x.com/sndatarkar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#269CEF]"
            >
              <span className="inline-block size-1.5 rounded-full bg-[#269CEF]" />
              {site.handle}
            </a>
          </div>
        </div>

        <p className="mt-6 font-mono text-[11px] text-[var(--muted-foreground)]">
          Made with &lt;3 and lots of chai in {site.location}.
        </p>
      </div>

      {/* Dithered Pixel Earth Dome + Orbiting Satellite + Frosted Pill CTA */}
      <div className="relative mt-7">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="pointer-events-none absolute left-[24%] top-1 z-10 size-7 -rotate-12"
          aria-hidden
        >
          <rect x="4" y="13" width="7" height="6" fill="#269CEF" />
          <rect x="21" y="13" width="7" height="6" fill="#269CEF" />
          <rect x="12" y="10" width="8" height="12" rx="1" fill="#F2F2F2" stroke="#0F1111" strokeWidth="1" />
          <rect x="14" y="13" width="4" height="4" fill="#FE5100" />
          <path d="M16 10V6M14 6h4" stroke="#FFCC1C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <DitherEarthFooter />

        <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center px-4">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pn-btn-secondary px-4 py-2 text-xs font-medium"
          >
            <span className="text-[var(--muted-foreground)]">Say hi</span>
            <span className="flex -space-x-1" aria-hidden>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#FF4D93] text-[9px] font-bold text-[#0F1111]">☺</span>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#FFCC1C] text-[9px] font-bold text-[#0F1111]">☺</span>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#4AB765] text-[9px] font-bold text-[#0F1111]">☺</span>
            </span>
            <span className="font-mono font-semibold">
              {site.peepsCount}
            </span>
            <span className="text-[var(--muted-foreground)]">peeps · Book ↗</span>
          </a>
        </div>
      </div>

      {/* Floating scroll-to-top button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="pn-fab fixed bottom-5 right-5 z-40 hidden size-10 md:inline-flex"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </footer>
  );
}
