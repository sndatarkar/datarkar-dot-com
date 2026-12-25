"use client";

import Link from "next/link";
import { useState } from "react";

import { bookshelf, type BookItem } from "@/lib/content";

const bookLabel = (b: BookItem) =>
  [b.title, b.lang && `(${b.subtitle})`, b.author && `by ${b.author}`].filter(Boolean).join(" ");

/** The favourites, with notes. `allBooksCount` adds the homepage's link to the full shelf. */
export function BookshelfSection({ heading, allBooksCount }: { heading?: string; allBooksCount?: number }) {
  return (
    <section id="bookshelf" className={`section-band scroll-mt-16 ${allBooksCount ? "defer-render" : ""}`}>
      {heading && (
        <div className="section-header-bar">
          <h2 className="section-heading">{heading}</h2>
        </div>
      )}
      <div className="mx-auto max-w-[740px] px-5 py-9 sm:px-6">
        <BookRail books={bookshelf} initialOpenId={bookshelf[0]?.id} hint="Click any spine to open the book" />
        {allBooksCount && (
          <Link href="/bookshelf" className="mt-4 block text-center text-[12.5px] font-medium hover:underline">
            See all {allBooksCount} books by language and genre →
          </Link>
        )}
      </div>
    </section>
  );
}

export function BookRail({
  books,
  initialOpenId = null,
  hint,
}: {
  books: BookItem[];
  initialOpenId?: string | null;
  /** Shown under the shelf while every book is closed. */
  hint?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(initialOpenId);

  const activeBook = books.find((b) => b.id === openId) ?? null;

  const fontClass = (font?: BookItem["spineFont"]) => {
    if (font === "serif") return "font-serif";
    if (font === "mono") return "font-mono";
    return "font-sans";
  };

  return (
    <div>
      {/* Shelf row: scrolls sideways on narrow screens, never shows a scrollbar.
          w-max + mx-auto centres when it fits and scrolls from the start when it doesn't. */}
      <div className="no-scrollbar overflow-x-auto overflow-y-hidden px-2 pb-1 pt-2">
        <div className="mx-auto flex w-max items-end gap-1.5 sm:gap-2">
          {books.map((book) => {
            const isOpen = book.id === openId;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setOpenId(isOpen ? null : book.id)}
                aria-expanded={isOpen}
                aria-label={bookLabel(book)}
                title={bookLabel(book)}
                style={{
                  backgroundColor: isOpen ? book.coverBg : book.spineBg,
                  color: isOpen ? book.coverText : book.spineText,
                }}
                className={`book relative shrink-0 overflow-hidden rounded-[3px] border-[1.5px] border-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                  book.heightClass
                } ${isOpen ? "w-[152px] text-left sm:w-[168px]" : "w-[30px] sm:w-[36px]"}`}
              >
                {/* Both faces stay mounted at their final widths; the button's
                    width animates and simply clips them, so nothing reflows. */}
                <div
                  aria-hidden
                  data-show={!isOpen}
                  className="book-face absolute inset-y-0 left-0 flex w-[27px] flex-col items-center justify-between py-2.5 sm:w-[33px]"
                >
                  <span className="h-1 w-3 rounded-full opacity-75" style={{ backgroundColor: book.accent }} />
                  <span
                    lang={book.lang}
                    // Letter-spacing would break the joined headline of Devanagari.
                    className={`${fontClass(book.spineFont)} max-h-[148px] overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-semibold uppercase ${
                      book.lang ? "" : "tracking-wider"
                    }`}
                    style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
                  >
                    {book.title}
                  </span>
                  <span className="font-mono text-[7px] opacity-60">
                    {book.author.split(" ").pop()?.slice(0, 3).toUpperCase()}
                  </span>
                </div>

                <div
                  aria-hidden
                  data-show={isOpen}
                  className="book-face absolute inset-y-0 left-0 flex w-[149px] flex-col justify-between p-3.5 sm:w-[165px]"
                >
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] opacity-70">{book.subtitle}</p>
                    <div className="mt-2 h-[2px] w-7" style={{ backgroundColor: book.accent }} />
                  </div>
                  <p
                    lang={book.lang}
                    className={`${fontClass(book.spineFont)} font-bold ${
                      book.title.length > 26 ? "text-[16px]" : "text-[21px]"
                    } ${book.lang ? "leading-[1.3]" : "leading-[1.06] tracking-tight"}`}
                  >
                    {book.title}
                  </p>
                  <div className="flex items-end justify-between gap-2 border-t border-current/15 pt-2">
                    <span className="text-[11px] font-medium opacity-85">{book.author}</span>
                    <span className="size-3.5 shrink-0 rounded-full opacity-90" style={{ backgroundColor: book.accent }} />
                  </div>
                </div>
              </button>
            );
          })}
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
              </strong>
              {activeBook.note ? ` — ${activeBook.note}` : activeBook.author && ` by ${activeBook.author}`}
            </p>
            <span className="shrink-0 font-mono text-[10px]">
              Click spine to fold
            </span>
          </>
        ) : (
          <p className="mx-auto font-mono text-[10.5px]">{hint}</p>
        )}
      </div>
    </div>
  );
}
