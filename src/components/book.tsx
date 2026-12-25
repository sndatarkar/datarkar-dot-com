"use client";

import { BookCoverArt } from "@/components/book-cover-art";
import type { LibraryBook } from "@/lib/library";

/** Cover titles step down in size so long ones still fit above the art. */
function titleSize(title: string) {
  if (title.length > 34) return "text-[13.5px] leading-[1.15]";
  if (title.length > 20) return "text-[16px] leading-[1.12]";
  return "text-[20px] leading-[1.06]";
}

/** One book: a spine that turns to show its drawn front cover. */
export function Book({
  book,
  isOpen,
  onSelect,
}: {
  book: LibraryBook;
  isOpen: boolean;
  onSelect: () => void;
}) {
  const label = [book.roman ?? book.title, book.author && `by ${book.author}`].filter(Boolean).join(" ");
  // Devanagari sits on a joined headline: tracking and tight leading would break it.
  const spineType = book.lang ? "text-[12px]" : "text-[11px] uppercase tracking-wider";
  const coverType = book.lang
    ? `font-sans font-bold leading-[1.3] ${book.title.length > 18 ? "text-[16px]" : "text-[20px]"}`
    : `font-display ${titleSize(book.title)}`;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isOpen}
      aria-label={label}
      title={label}
      style={{
        backgroundColor: isOpen ? book.coverBg : book.spineBg,
        color: isOpen ? book.coverText : book.spineText,
      }}
      className={`book relative shrink-0 overflow-hidden rounded-[3px] border-[1.5px] border-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
        book.heightClass
      } ${isOpen ? "w-[152px] sm:w-[168px]" : "w-[30px] sm:w-[36px]"}`}
    >
      {/* Both faces stay mounted at their final widths (the cover a hair wider, so
          its art always reaches the edge); the button's
          width animates and simply clips them, so nothing reflows. */}
      <div
        aria-hidden
        data-show={!isOpen}
        className="book-face absolute inset-y-0 left-0 flex w-[27px] flex-col items-center gap-2 py-2.5 sm:w-[33px]"
      >
        <span className="h-1 w-3 shrink-0 rounded-full opacity-75" style={{ backgroundColor: book.accent }} />
        <span
          lang={book.lang}
          className={`${spineType} min-h-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-center font-semibold`}
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          {book.spine ?? book.title}
        </span>
      </div>

      <div
        aria-hidden
        data-show={isOpen}
        className="book-face absolute inset-y-0 left-0 flex w-[151px] flex-col justify-between text-left sm:w-[167px]"
      >
        <div className="px-3 pt-2.5">
          <p lang={book.lang} className={coverType}>
            {book.title}
          </p>
          {book.author && <p className="mt-1 text-[10.5px] font-medium leading-tight">{book.author}</p>}
        </div>
        <BookCoverArt id={book.id} className="block w-full shrink-0" />
      </div>
    </button>
  );
}
