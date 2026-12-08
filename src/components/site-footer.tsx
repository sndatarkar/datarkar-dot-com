"use client";

import { DitherEarthFooter } from "@/components/dither-earth-footer";
import { footerQuote, site } from "@/lib/content";

export function SiteFooter() {
  const words = footerQuote.text.split(" ");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--background)] pt-12">
      {/* Staggered quote in Poppins */}
      <div className="mx-auto max-w-md px-5 text-center">
        <p className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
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
            <div className="relative flex size-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[#FE5100] font-mono text-[10px] font-bold text-white">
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
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FE5100]"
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
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1111]/80 px-4 py-2 text-xs font-medium text-[#F2F2F2] backdrop-blur-md transition-all hover:scale-[1.02] hover:border-[#FE5100] hover:bg-[#0F1111]"
          >
            <span className="text-[#F2F2F2]/75">Say hi</span>
            <span className="flex -space-x-1" aria-hidden>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#FF4D93] text-[9px] font-bold text-[#0F1111]">☺</span>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#FFCC1C] text-[9px] font-bold text-[#0F1111]">☺</span>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#4AB765] text-[9px] font-bold text-[#0F1111]">☺</span>
            </span>
            <span className="font-mono font-semibold text-white">
              {site.peepsCount}
            </span>
            <span className="text-[#F2F2F2]/75">peeps · Book ↗</span>
          </a>
        </div>
      </div>

      {/* Floating scroll-to-top button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 inline-flex size-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)]/90 text-[var(--muted-foreground)] shadow-md backdrop-blur-sm transition-all hover:border-[#FE5100] hover:text-[var(--foreground)]"
      >
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
          <path d="M8 12.5V3.5M4 7.5 8 3.5l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </footer>
  );
}
