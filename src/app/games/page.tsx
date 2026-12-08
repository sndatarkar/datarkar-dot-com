import type { Metadata } from "next";
import Link from "next/link";

import { StickerIcon } from "@/components/sticker-icons";
import { GAMES } from "@/lib/games/registry";

export const metadata: Metadata = {
  title: "Games",
  description: "Three daily puzzles: Alfazy (word), Hit and Blow (code) and Integra (equation). New puzzle every day at midnight IST.",
  alternates: { canonical: "/games" },
};

export default function GamesHubPage() {
  return (
    <>
      <section className="section-band pn-stack mt-3 px-5 py-6">
        <p className="font-mono text-[11px] text-[var(--muted-foreground)]">New puzzles daily · midnight IST</p>
        <h1 className="font-display mt-1 text-[34px] leading-tight">Daily games</h1>
        <p className="mt-1 max-w-md text-[13.5px] text-[var(--muted-foreground)]">
          Three small puzzles, same answer for everyone each day. No sign-up: your streaks stay in this browser.
        </p>
      </section>

      <section className="section-band">
        <div className="section-header-bar">
          <h2 className="section-heading">Today&apos;s puzzles</h2>
        </div>
        <ul className="divide-y divide-[var(--border)]">
          {GAMES.map((g) => (
            <li key={g.key}>
              <Link
                href={`/games/${g.slug}`}
                className="group flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--accent)]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <StickerIcon
                    name={g.icon}
                    className="size-9 transition-transform duration-150 group-hover:scale-[1.03]"
                  />
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold">{g.name}</span>
                    <span className="block truncate text-[12.5px] text-[var(--muted-foreground)]">{g.tag}</span>
                  </span>
                </span>
                <span className="pn-btn-secondary h-8 shrink-0 px-3.5 text-[12px]">Play →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
