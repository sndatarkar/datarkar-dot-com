"use client";

import { useState } from "react";

import type { socials as socialsData } from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";

type SocialItem = (typeof socialsData)[number];

function SocialIcon({ id }: { id: SocialItem["id"] }) {
  return <StickerIcon name={id === "email" ? "mail" : id} className="size-[22px]" />;
}

export function SocialsGrid({ items }: { items: readonly SocialItem[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (item: SocialItem) => {
    void navigator.clipboard?.writeText(item.handle);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0">
      {items.map((item, idx) => {
        const borderClasses = `${idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""} ${
          idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)]" : ""
        }`;

        const inner = (
          <>
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-transform duration-[120ms] ease-out group-hover:-translate-x-px group-hover:-translate-y-px">
                <SocialIcon id={item.id} />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-snug text-[var(--foreground)]">
                  {item.label}
                </p>
                <p className="truncate font-mono text-[11px] text-[var(--muted-foreground)]">
                  {copiedId === item.id ? "Copied to clipboard!" : item.handle}
                </p>
              </div>
            </div>
            <span className="ml-2 shrink-0 font-mono text-xs text-[var(--muted-foreground)] transition-transform duration-150 group-hover:text-[var(--foreground)]">
              {item.copyable ? (
                copiedId === item.id ? (
                  <span className="text-[#4AB765]">✓</span>
                ) : (
                  <StickerIcon name="copy" className="size-4" />
                )
              ) : (
                <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              )}
            </span>
          </>
        );

        if (item.copyable) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCopy(item)}
              className={`group flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-[var(--accent)] ${borderClasses}`}
            >
              {inner}
            </button>
          );
        }

        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--accent)] ${borderClasses}`}
          >
            {inner}
          </a>
        );
      })}
    </div>
  );
}
