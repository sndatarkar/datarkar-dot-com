"use client";

import { useEffect, useRef, useState } from "react";

import { StickerIcon } from "@/components/sticker-icons";
import { CornerMascot } from "@/components/stickers";
import { site } from "@/lib/content";

/** One digit as a 0–9 strip that rolls to the target digit. */
function Digit({ d }: { d: number }) {
  return (
    <span className="flex h-12 w-9 items-center justify-center overflow-hidden rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--paper)] sm:h-14 sm:w-10">
      <span className="h-[1em] overflow-hidden font-display text-[30px] leading-none sm:text-[34px]">
        <span
          className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
          style={{ transform: `translateY(-${d * 10}%)` }}
        >
          {Array.from({ length: 10 }, (_, n) => (
            <span key={n} className="h-[1em]">
              {n}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

function Odometer({ value }: { value: number }) {
  const chars = value.toLocaleString("en-IN").split("");
  return (
    <span className="flex items-end justify-center gap-1" aria-hidden>
      {chars.map((c, i) => {
        // Key from the right so existing digits keep their strip (and roll) when the number grows.
        const key = chars.length - i;
        return /\d/.test(c) ? (
          <Digit key={key} d={Number(c)} />
        ) : (
          <span key={key} className="font-display pb-1 text-[26px] leading-none">
            {c}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Footer sign-off: a real "people waved hi" counter (Supabase via /api/waves),
 * one wave per browser. Without a configured counter it degrades to Say hi + Book.
 */
export function WaveWall() {
  const [count, setCount] = useState<number | null | undefined>(undefined); // undefined = loading
  const [waved, setWaved] = useState(false);
  const [bob, setBob] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  // The counter sits in the footer, so only ask for it once the visitor gets close.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        fetch("/api/waves")
          .then((r) => r.json())
          .then((d: { count: number | null; waved: boolean }) => {
            setCount(d.count);
            setWaved(d.waved);
          })
          .catch(() => setCount(null));
      },
      { rootMargin: "800px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const wave = async () => {
    if (waved || typeof count !== "number") return;
    const before = count;
    setCount(before + 1); // optimistic
    setWaved(true);
    setBob(true);
    setTimeout(() => setBob(false), 450);
    try {
      const res = await fetch("/api/waves", { method: "POST" });
      const d = (await res.json()) as { count: number | null };
      if (typeof d.count === "number") setCount(d.count);
      else throw new Error();
    } catch {
      setCount(before);
      setWaved(false);
    }
  };

  const live = typeof count === "number";
  const bubble = waved ? "Hey! Thanks for waving." : live ? "Psst — say hi?" : "Say hi, I reply to everyone.";

  return (
    <div ref={ref} className="flex flex-col items-center px-5 pb-12 pt-10 text-center">
      {/* Mascot + speech bubble */}
      <div className="flex items-end gap-2">
        <span
          className={`transition-transform duration-300 ease-out motion-reduce:transition-none ${bob ? "-translate-y-2" : ""}`}
        >
          <CornerMascot variant="axolotl" className="h-16 w-auto" />
        </span>
        <span className="relative mb-8 rounded-xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[13px] font-medium">
          {bubble}
          <span
            className="absolute -left-[7px] bottom-2 size-3 rotate-45 border-b-[1.5px] border-l-[1.5px] border-[var(--ink)] bg-[var(--paper)]"
            aria-hidden
          />
        </span>
      </div>

      {/* Counter */}
      {count !== null && (
        <div className="mt-5" aria-live="polite">
          {live ? (
            <Odometer value={count} />
          ) : (
            <span className="flex justify-center gap-1" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-12 w-9 rounded-lg border-[1.5px] border-[var(--border)] sm:h-14 sm:w-10" />
              ))}
            </span>
          )}
          <p className="mt-2.5 text-[14px] text-[var(--muted-foreground)]">
            {live && <span className="sr-only">{count.toLocaleString("en-IN")} </span>}
            {count === 1 ? "person has" : "people have"} waved hi{waved ? ", you included" : ""}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        {live ? (
          <button type="button" onClick={wave} disabled={waved} className="pn-btn-primary h-11 gap-2 px-5 text-[14px] disabled:opacity-100">
            <StickerIcon name="wave" className="size-5" />
            {waved ? "Waved" : "Wave hi"}
          </button>
        ) : (
          <a href={`mailto:${site.email}?subject=Hi%20Shubham`} className="pn-btn-primary h-11 gap-2 px-5 text-[14px]">
            <StickerIcon name="wave" className="size-5" />
            Say hi
          </a>
        )}
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="pn-btn-secondary h-11 px-5 text-[14px]">
          Book a call ↗
        </a>
      </div>
    </div>
  );
}
