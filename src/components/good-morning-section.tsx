"use client";

import { useState, useSyncExternalStore } from "react";

import { CornerMascot, InlineEditorialSticker } from "@/components/stickers";
import { editorialBullets } from "@/lib/content";

const LEFT_VARIANTS = ["claude", "cube", "cloud"] as const;
const RIGHT_VARIANTS = ["star", "cloud", "cube"] as const;

const emptySubscribe = () => () => {};

function getClientGreeting() {
  const hour = new Date().getHours();
  if (hour >= 17) return "Good evening !";
  if (hour >= 12) return "Good afternoon !";
  return "Good morning !";
}

export function GoodMorningSection() {
  const greeting = useSyncExternalStore(
    emptySubscribe,
    getClientGreeting,
    () => "Good morning !",
  );
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(0);

  return (
    <section className="section-band relative pt-4">
      {/* Flanking clickable corner mascots peeking along the top hairline */}
      <div className="flex items-end justify-between px-5">
        <button
          type="button"
          onClick={() => setLeftIdx((i) => (i + 1) % LEFT_VARIANTS.length)}
          title="Click to swap mascot"
          aria-label="Swap left mascot"
          className="group -mb-1 inline-flex transition-transform duration-150 hover:-translate-y-1 hover:rotate-3 active:scale-95"
        >
          <CornerMascot variant={LEFT_VARIANTS[leftIdx]} className="size-11" />
        </button>

        <button
          type="button"
          onClick={() => setRightIdx((i) => (i + 1) % RIGHT_VARIANTS.length)}
          title="Click to swap mascot"
          aria-label="Swap right mascot"
          className="group -mb-1 inline-flex transition-transform duration-150 hover:-translate-y-1 hover:-rotate-3 active:scale-95"
        >
          <CornerMascot variant={RIGHT_VARIANTS[rightIdx]} className="size-11" />
        </button>
      </div>

      {/* Greeting bar */}
      <div className="border-y border-[var(--border)] bg-[var(--card-subtle)] px-5 py-3">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
          {greeting}
        </h2>
      </div>

      {/* Editorial bullets with inline stickers */}
      <ul className="space-y-4 px-6 py-5 text-[14px] leading-relaxed text-[var(--muted-foreground)]">
        {editorialBullets.map((item) => (
          <li key={item.lead} className="flex items-start gap-2.5">
            <span
              className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--muted-foreground)]/60"
              aria-hidden
            />
            <p>
              <strong className="font-semibold text-[var(--foreground)]">
                {item.lead}
              </strong>{" "}
              <InlineEditorialSticker kind={item.sticker} />{" "}
              <span>{item.rest}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
