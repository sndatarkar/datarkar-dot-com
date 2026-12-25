"use client";

import Link from "next/link";
import { useState } from "react";

import { Book } from "@/components/book";
import { bookshelf } from "@/lib/content";

/** The homepage shelf. `allBooksCount` is the total in the link to the full page. */
export function BookshelfSection({ allBooksCount }: { allBooksCount: number }) {
  const [openId, setOpenId] = useState<string | null>(bookshelf[0]?.id ?? null);

  const activeBook = bookshelf.find((b) => b.id === openId) ?? null;

  return (
    <section id="bookshelf" className="section-band defer-render scroll-mt-16 px-5 py-9 sm:px-6">
      <div className="mx-auto max-w-[740px]">
        {/* Shelf row: scrolls sideways on narrow screens, never shows a scrollbar.
            w-max + mx-auto centres when it fits and scrolls from the start when it doesn't. */}
        <div className="no-scrollbar overflow-x-auto overflow-y-hidden px-2 pb-1 pt-2">
          <div className="mx-auto flex w-max items-end gap-1.5 sm:gap-2">
            {bookshelf.map((book) => (
              <Book
                key={book.id}
                book={book}
                isOpen={book.id === openId}
                onSelect={() => setOpenId(book.id === openId ? null : book.id)}
              />
            ))}
          </div>
        </div>

        {/* Sleek 3D shelf ledge */}
        <div
          className="mx-auto h-2 w-full rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--paper)]"
          aria-hidden
        />

        {/* Selected book takeaway note */}
        <div className="mt-3.5 flex min-h-[22px] items-center justify-between gap-3 px-1 text-[11.5px] text-[var(--muted-foreground)]">
          {activeBook ? (
            <>
              <p className="truncate">
                <strong className="font-medium text-[var(--foreground)]">
                  {activeBook.title}
                </strong>{" "}
                — {activeBook.note}
              </p>
              <span className="shrink-0 font-mono text-[10px]">
                Click spine to fold
              </span>
            </>
          ) : (
            <p className="mx-auto font-mono text-[10.5px]">
              Click any book spine to inspect the cover & note
            </p>
          )}
        </div>

        <Link href="/bookshelf" className="mt-4 block text-center text-[12.5px] font-medium hover:underline">
          See all {allBooksCount} books by language and genre →
        </Link>
      </div>
    </section>
  );
}
