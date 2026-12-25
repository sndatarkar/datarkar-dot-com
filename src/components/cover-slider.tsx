"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { StickerIcon, type StickerIconName } from "@/components/sticker-icons";
import { companies, site } from "@/lib/content";

type Slide = {
  kicker: string;
  title: string;
  cta: string;
  href: string;
  bg: string;
  icon?: StickerIconName;
};

const [meeticulous, rajmudra, timewheel] = companies;

const SLIDES: Slide[] = [
  { kicker: site.name, title: site.tagline, cta: "Book a call", href: site.bookingUrl, bg: "#FE5100" },
  { kicker: meeticulous.name, title: meeticulous.blurb, cta: "Visit", href: meeticulous.url, bg: "#FF4D93", icon: meeticulous.icon },
  { kicker: rajmudra.name, title: rajmudra.blurb, cta: "Visit", href: rajmudra.url, bg: "#FFCC1C", icon: rajmudra.icon },
  { kicker: timewheel.name, title: timewheel.blurb, cta: "Visit", href: timewheel.url, bg: "#269CEF", icon: timewheel.icon },
  { kicker: "Daily games", title: "A fresh word & number puzzle every day.", cta: "Play", href: "/games", bg: "#4AB765", icon: "gamepad" },
];

const INTERVAL = 5000;

/**
 * Cover banner carousel. Background colour morphs between slides; text and
 * CTA label cross-fade in place (all slides share one grid cell, so nothing
 * reflows). Autoplay pauses on hover/focus and is off under reduced motion.
 */
export function CoverSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el) return;

    let id: ReturnType<typeof setInterval> | null = null;
    let inView = true;

    const sync = () => {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && !id) {
        id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL);
      } else if (!shouldRun && id) {
        clearInterval(id);
        id = null;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (id) clearInterval(id);
    };
  }, [paused]);

  const slide = SLIDES[active];
  const external = slide.href.startsWith("http");

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="cover-morph relative flex size-full items-start gap-4 px-5 pt-4 text-[#0F1111] sm:px-6"
      style={{ backgroundColor: slide.bg }}
    >
      {/* Text: every slide stacked in one cell, only the active one shown */}
      <div className="grid min-w-0 flex-1" aria-live="polite">
        {SLIDES.map((s, i) => (
          <div
            key={s.kicker}
            aria-hidden={i !== active}
            data-active={i === active}
            className="cover-morph-item col-start-1 row-start-1 min-w-0"
          >
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em]">
              {s.icon && <StickerIcon name={s.icon} className="size-4" />}
              {s.kicker}
            </p>
            <p className="font-display mt-1 line-clamp-3 text-[17px] leading-[1.15] sm:line-clamp-2 sm:text-[22px]">{s.title}</p>
          </div>
        ))}
      </div>

      {/* CTA: one button, labels cross-fade inside it */}
      <Link
        href={slide.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="pn-btn-primary mt-3 h-9 shrink-0 px-4 text-[13px] sm:h-10 sm:px-5"
      >
        <span className="grid">
          {SLIDES.map((s, i) => (
            <span
              key={s.kicker}
              aria-hidden={i !== active}
              data-active={i === active}
              className="cover-morph-item col-start-1 row-start-1 text-center"
            >
              {s.cta} {s.href.startsWith("http") ? "↗" : "→"}
            </span>
          ))}
        </span>
      </Link>

      {/* Dots */}
      <div className="absolute right-5 bottom-3 flex gap-1.5 sm:right-6">
        {SLIDES.map((s, i) => (
          <button
            key={s.kicker}
            type="button"
            aria-label={`Show ${s.kicker}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full border border-[#0F1111] transition-[width,background-color] duration-300 ${
              i === active ? "w-5 bg-[#0F1111]" : "w-2 bg-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
