import { describe, it, expect } from "vitest";
import { allBooks, homeBooks, library } from "./books";

const isbn13Valid = (isbn: string) =>
  /^\d{13}$/.test(isbn) &&
  [...isbn].reduce((sum, d, i) => sum + Number(d) * (i % 2 ? 3 : 1), 0) % 10 === 0;

describe("library", () => {
  it("has unique book and shelf ids (they are React keys and DOM anchors)", () => {
    const books = allBooks.map((b) => b.id);
    const shelves = library.flatMap((l) => l.shelves.map((s) => s.id));
    expect(new Set(books).size).toBe(books.length);
    expect(new Set(shelves).size).toBe(shelves.length);
  });

  it("has no empty shelves", () => {
    for (const s of library.flatMap((l) => l.shelves)) expect(s.books.length, s.id).toBeGreaterThan(0);
  });

  it("only carries ISBNs that pass the ISBN-13 check digit", () => {
    for (const b of allBooks) if (b.isbn) expect(isbn13Valid(b.isbn), `${b.id} ${b.isbn}`).toBe(true);
  });

  it("tags and transliterates every Devanagari title", () => {
    for (const b of allBooks.filter((b) => /[\u0900-\u097F]/.test(b.title))) {
      expect(b.lang, b.id).toBeDefined();
      expect(b.roman, b.id).toBeTruthy();
    }
  });

  it("resolves every homepage pick", () => {
    expect(homeBooks).toHaveLength(8);
  });
});
