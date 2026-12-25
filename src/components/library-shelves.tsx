"use client";

import { useState } from "react";

import { Book } from "@/components/book";
import type { LibrarySection, Shelf } from "@/lib/library";

/**
 * One genre's stretch of shelf. One book always faces out, as in a bookshop, so
 * the width never changes and a genre with a single book still fills its space.
 */
function GenreShelf({ shelf }: { shelf: Shelf }) {
  const [openId, setOpenId] = useState(shelf.books[0].id);
  const active = shelf.books.find((b) => b.id === openId) ?? shelf.books[0];

  return (
    <div className="flex min-w-0 max-w-full flex-[1_1_auto] flex-col justify-end">
      <div className="no-scrollbar overflow-x-auto overflow-y-hidden px-0.5 pb-1 pt-2">
        <div className="flex h-[234px] w-max items-end gap-1.5 sm:gap-2">
          {shelf.books.map((book) => (
            <Book key={book.id} book={book} isOpen={book.id === openId} onSelect={() => setOpenId(book.id)} />
          ))}
        </div>
      </div>
      <div className="h-2 rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--paper)]" aria-hidden />
      {/* w-0 + min-w-full: the caption wraps to the shelf instead of widening it. */}
      <div className="mt-2.5 w-0 min-w-full px-1">
        <h3 className="flex items-baseline justify-between gap-2 text-[13px] font-semibold text-[var(--foreground)]">
          {shelf.genre}
          <span className="text-[11px] font-normal text-[var(--muted-foreground)]" aria-label={`${shelf.books.length} books`}>
            {shelf.books.length}
          </span>
        </h3>
        <div className="mt-0.5 text-[11.5px] leading-[17px]" aria-live="polite">
          <p className="truncate font-medium text-[var(--foreground)]">{active.roman ?? active.title}</p>
          <p className="min-h-[34px] text-[var(--muted-foreground)]">{active.note ?? active.author}</p>
        </div>
      </div>
    </div>
  );
}

export function LibraryShelves({ section }: { section: LibrarySection }) {
  return (
    <div className="flex flex-wrap items-start gap-x-4 gap-y-7 px-4 pb-6 pt-5 sm:px-5">
      {section.shelves.map((shelf) => (
        <GenreShelf key={shelf.id} shelf={shelf} />
      ))}
    </div>
  );
}
