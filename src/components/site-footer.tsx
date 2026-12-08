"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { DitherEarthFooter } from "@/components/dither-earth-footer";
import { CycleChip, type CycleItem } from "@/components/cycle-chip";
import { companies, footerIntro, footerQuote, site } from "@/lib/content";
import { StickerIcon, type StickerIconName } from "@/components/sticker-icons";

const circle = "flex size-6 items-center justify-center overflow-hidden rounded-full";

const sticker = (name: StickerIconName) => (
  <span className={circle}>
    <StickerIcon name={name} className="size-[18px]" />
  </span>
);

const names: CycleItem[] = footerIntro.names.map((n) => ({
  label: n.label,
  icon:
    "image" in n ? (
      <span className={`${circle} bg-[#0F1111]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={n.image} alt="" className="size-full object-cover object-top" />
      </span>
    ) : (
      sticker(n.icon)
    ),
}));
const professions: CycleItem[] = footerIntro.professions.map((p) => ({ label: p.label, icon: sticker(p.icon) }));
const ventures: CycleItem[] = companies
  .filter((c) => c.role === "Founder")
  .map((c) => ({ label: c.name, icon: sticker(c.icon) }));
const cities: CycleItem[] = footerIntro.cities.map((c) => ({ label: c, icon: sticker("pin") }));
const places: CycleItem[] = footerIntro.places.map((p) => ({ label: p.label, icon: sticker(p.icon) }));
// One array per line, so tapping/autoplay never reflows the sentence on desktop
// (widest line, founder + city, is ~495px of the ~560px column).
// Last value: auto-advance period (ms). Different periods so the full combination
// only repeats every lcm(2·2, 3·3, 4·4, 5·4, 6·5) s = 12 min.
const MOBILE_STACK = new Set(["and founder of", "You may find me at"]);
const lines: [string, CycleItem[], string, number][][] = [
  [
    ["Hi, I’m", names, "", 2000],
    ["— a", professions, "", 3000],
  ],
  [
    ["and founder of", ventures, ",", 4000],
    ["based in", cities, ".", 5000],
  ],
  [["You may find me at", places, "", 6000]],
];

export function SiteFooter() {
  const onBlog = usePathname().startsWith("/blog");
  const words = footerQuote.text.split(" ");
  const [place, setPlace] = useState(0);
  const [photoOpen, setPhotoOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="section-band relative mb-4 pt-12">
      {/* Quote + intro sentence: skipped on blog pages, where the post is the content */}
      {!onBlog && (
        <>
      {/* Staggered quote in Poppins */}
      <div className="mx-auto max-w-[600px] px-5 text-center">
        <p className="mx-auto max-w-md font-display text-[26px] leading-snug text-[var(--foreground)]">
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

        {/* Intro sentence: every pill cycles on tap (names, professions, places) */}
        <div className="mt-6 flex flex-col items-center gap-y-2 font-display text-[16px] font-bold text-[var(--muted-foreground)]">
          {lines.map((line, li) => (
            <div key={li} className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2">
              {line.map(([lead, items, trail, every]) => (
                // Lead-in + chip stay together; the unit only wraps inside itself when it can't fit a line.
                // Phones: one unit per row; long lead-ins always sit above their pill, so height never changes.
                <span key={lead} className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 max-sm:basis-full">
                  <span className={MOBILE_STACK.has(lead) ? "max-sm:basis-full max-sm:text-center" : ""}>{lead}</span>
                  {/* items-center keeps punctuation on the text's line, not the pill's bottom edge */}
                  <span className="inline-flex items-center whitespace-nowrap">
                    <CycleChip items={items} hint="Tap for" every={every} onChange={items === places ? setPlace : undefined} />
                    {trail && <span className="ml-0.5">{trail}</span>}
                  </span>
                </span>
              ))}
              {li === lines.length - 1 && (
                <span className="group relative inline-flex basis-full items-center justify-center gap-x-2 sm:basis-auto">
                  <span>like</span>
                  <span className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => setPhotoOpen((o) => !o)}
                      aria-expanded={photoOpen}
                      aria-label={`Photo of me at ${footerIntro.places[place].label}`}
                      className="pn-btn-secondary gap-1.5 rounded-full py-0.5 pl-0.5 pr-3 align-middle text-[var(--foreground)]"
                    >
                      <span className={circle}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={footerIntro.places[place].photo} alt="" className="size-full object-cover object-top" />
                      </span>
                      <span className="font-display text-[16px] leading-5">this</span>
                    </button>
                    <span className="ml-0.5">.</span>
                  </span>
                  {/* Hover (mouse) or tap (touch) reveals the photo for the current place */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-44 -translate-x-1/2 -rotate-3 rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--paper)] p-1.5 transition duration-200 ease-out ${
                      photoOpen
                        ? "visible scale-100 opacity-100"
                        : "invisible scale-95 opacity-0 group-hover:visible group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={footerIntro.places[place].photo}
                      alt=""
                      className="aspect-square w-full rounded-[3px] object-cover object-top"
                    />
                    <span className="mt-1.5 block text-center text-[13px] text-[var(--foreground)]">
                      {footerIntro.places[place].label}
                    </span>
                  </span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
        </>
      )}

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
