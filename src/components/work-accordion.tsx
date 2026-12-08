"use client";

import Link from "next/link";
import { useState } from "react";

import { FolderNoteSticker } from "@/components/stickers";
import type { WorkYearGroup } from "@/lib/content";

export function WorkAccordion({ groups }: { groups: WorkYearGroup[] }) {
  const [openYears, setOpenYears] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g, i) => [g.year, i < 2])),
  );

  const toggleYear = (year: string) => {
    setOpenYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  return (
    <div className="divide-y divide-[var(--border)]">
      {groups.map((group) => {
        const isOpen = !!openYears[group.year];
        return (
          <div key={group.year} className="px-4 py-3.5 sm:px-5">
            <button
              type="button"
              onClick={() => toggleYear(group.year)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between text-left"
            >
              <span className="inline-flex items-center gap-2.5">
                <FolderNoteSticker className="size-6 transition-transform duration-150 group-hover:-rotate-6" />
                <span className="year-badge">{group.year}</span>
              </span>
              <span className="rounded-md border border-[var(--border)] bg-[var(--card-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--foreground)]">
                {group.items.length} {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <ul className="mt-2.5 space-y-1">
                {group.items.map((item) => {
                  const rowContent = (
                    <>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2.5">
                        <span className="shrink-0 text-[13px] font-semibold text-[var(--foreground)] transition-colors group-hover:text-[#FE5100]">
                          {item.name}
                        </span>
                        <span className="truncate text-[12.5px] text-[var(--muted-foreground)]">
                          {item.description}
                        </span>
                      </div>

                      <div className="ml-3 flex shrink-0 items-center gap-2">
                        <span
                          style={{
                            backgroundColor: `${item.tagColor}1f`,
                            color: item.tagColor,
                          }}
                          className="hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold sm:inline-flex"
                        >
                          {item.tag}
                        </span>
                        <span
                          className="font-mono text-xs text-[var(--muted-foreground)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]"
                          aria-hidden
                        >
                          ↗
                        </span>
                      </div>
                    </>
                  );

                  return (
                    <li key={`${group.year}-${item.name}`}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-[var(--card)]"
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-[var(--card)]"
                        >
                          {rowContent}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
