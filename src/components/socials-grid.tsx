"use client";

import { useState } from "react";

import type { socials as socialsData } from "@/lib/content";

type SocialItem = (typeof socialsData)[number];

function SocialIcon({ id }: { id: SocialItem["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-[var(--foreground)]" aria-hidden>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.72 1.22 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 10 2Z"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-[var(--foreground)]" aria-hidden>
          <path d="M11.6 8.8 17 2.5h-1.3l-4.7 5.5L7.3 2.5H3l5.7 8.3L3 17.5h1.3l5-5.8 4 5.8h4.3l-6-8.7Zm-1.8 2-.6-.8L4.8 3.6h2l3.7 5.3.6.8 4.8 6.8h-2l-4.1-5.7Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-[#269CEF]" aria-hidden>
          <path d="M4.98 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM3.7 7.8h2.56V16H3.7V7.8Zm4.2 0h2.45v1.12h.04c.34-.65 1.18-1.34 2.43-1.34 2.6 0 3.08 1.71 3.08 3.94V16h-2.56v-3.97c0-.95-.02-2.16-1.32-2.16-1.32 0-1.52 1.03-1.52 2.1V16H7.9V7.8Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-4 text-[#FF4D93]" aria-hidden>
          <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="14.2" cy="5.8" r="1" fill="currentColor" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-[#FE5100]" aria-hidden>
          <path d="M17.4 6.1a2.2 2.2 0 0 0-1.5-1.6C14.5 4.1 10 4.1 10 4.1s-4.5 0-5.9.4A2.2 2.2 0 0 0 2.6 6.1C2.2 7.5 2.2 10 2.2 10s0 2.5.4 3.9a2.2 2.2 0 0 0 1.5 1.6c1.4.4 5.9.4 5.9.4s4.5 0 5.9-.4a2.2 2.2 0 0 0 1.5-1.6c.4-1.4.4-3.9.4-3.9s0-2.5-.4-3.9ZM8.4 12.5V7.5L12.7 10l-4.3 2.5Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="size-4 text-[#4AB765]" aria-hidden>
          <rect x="2.75" y="4.5" width="14.5" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="m3.5 5.5 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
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
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] transition-colors group-hover:border-[#FE5100]/45">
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
                  <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
                    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M3.5 10.5h-.8a1.2 1.2 0 0 1-1.2-1.2V3.7a1.2 1.2 0 0 1 1.2-1.2h5.6a1.2 1.2 0 0 1 1.2 1.2v.8" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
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
              className={`group flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-[var(--card)]/55 ${borderClasses}`}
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
            className={`group flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[var(--card)]/55 ${borderClasses}`}
          >
            {inner}
          </a>
        );
      })}
    </div>
  );
}
