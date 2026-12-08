"use client";

import { useState } from "react";

import { bookshelf, type BookItem } from "@/lib/content";

export function BookshelfSection() {
  const [openId, setOpenId] = useState<string | null>(bookshelf[0]?.id ?? null);

  const activeBook = bookshelf.find((b) => b.id === openId) ?? null;

  const fontClass = (font?: BookItem["spineFont"]) => {
    if (font === "serif") return "font-serif";
    if (font === "mono") return "font-mono";
    return "font-sans";
  };

  return (
    <section id="bookshelf" className="section-band scroll-mt-16 px-5 py-9 sm:px-6">
      <div className="mx-auto max-w-[740px]">
        {/* Shelf row */}
        <div className="flex items-end justify-center gap-1.5 overflow-x-auto px-2 pb-1 pt-2 sm:gap-2">
          {bookshelf.map((book) => {
            const isOpen = book.id === openId;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setOpenId(isOpen ? null : book.id)}
                aria-expanded={isOpen}
                title={`${book.title} by ${book.author}`}
                style={{
                  backgroundColor: isOpen ? book.coverBg : book.spineBg,
                  color: isOpen ? book.coverText : book.spineText,
                }}
                className={`relative shrink-0 overflow-hidden rounded-[3px] border border-black/20 shadow-[inset_2px_0_4px_rgba(255,255,255,0.18),inset_-2px_0_4px_rgba(0,0,0,0.22),0_4px_12px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[var(--primary)] ${
                  book.heightClass
                } ${
                  isOpen
                    ? "w-[152px] sm:w-[168px] text-left"
                    : "w-[30px] sm:w-[36px] hover:-translate-y-1.5"
                }`}
              >
                {isOpen ? (
                  /* Expanded Front Cover */
                  <div className="flex h-full flex-col justify-between p-3.5">
                    <div>
                      <p
                        className="font-mono text-[8px] uppercase tracking-[0.14em] opacity-70"
                      >
                        {book.subtitle}
                      </p>
                      <div
                        className="mt-2 h-[2px] w-7"
                        style={{ backgroundColor: book.accent }}
                      />
                    </div>

                    <h3
                      className={`${fontClass(book.spineFont)} text-[21px] font-bold leading-[1.06] tracking-tight`}
                    >
                      {book.title}
                    </h3>

                    <div className="flex items-end justify-between gap-2 border-t border-current/15 pt-2">
                      <span className="text-[11px] font-medium opacity-85">
                        {book.author}
                      </span>
                      <span
                        className="size-3.5 shrink-0 rounded-full opacity-90"
                        style={{ backgroundColor: book.accent }}
                        aria-hidden
                      />
                    </div>
                  </div>
                ) : (
                  /* Upright Spine */
                  <div className="flex h-full flex-col items-center justify-between py-2.5">
                    <span
                      className="h-1 w-3 rounded-full opacity-75"
                      style={{ backgroundColor: book.accent }}
                      aria-hidden
                    />
                    <span
                      className={`${fontClass(book.spineFont)} max-h-[148px] overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-semibold tracking-wider uppercase`}
                      style={{
                        writingMode: "vertical-rl",
                        textOrientation: "mixed",
                      }}
                    >
                      {book.title}
                    </span>
                    <span className="text-[7px] font-mono opacity-60">
                      {book.author.split(" ").pop()?.slice(0, 3).toUpperCase()}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Sleek 3D shelf ledge */}
        <div
          className="mx-auto h-2 w-full rounded-full border border-[var(--border)] bg-gradient-to-b from-[var(--muted)] to-[var(--card-subtle)] shadow-inner"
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
      </div>
    </section>
  );
}
