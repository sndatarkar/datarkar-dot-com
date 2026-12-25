import { describe, expect, it } from "vitest";

import { booksWithArt } from "../components/book-cover-art";
import { bookshelf } from "./content";
import { allBooks, ISBNS, library } from "./library";

describe("library", () => {
  it("has unique book ids and no empty shelves", () => {
    const ids = allBooks.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const section of library) for (const shelf of section.shelves) expect(shelf.books.length).toBeGreaterThan(0);
  });

  it("includes every homepage book", () => {
    const ids = allBooks.map((b) => b.id);
    for (const b of bookshelf) expect(ids).toContain(b.id);
  });

  it("has a drawn cover for every book, and no leftovers", () => {
    expect([...booksWithArt].sort()).toEqual(allBooks.map((b) => b.id).sort());
  });

  it("gives Devanagari titles a language and a Latin spelling", () => {
    for (const b of allBooks.filter((x) => /[\u0900-\u097F]/.test(x.title))) {
      expect(b.lang, b.id).toBeTruthy();
      expect(b.roman, b.id).toBeTruthy();
    }
  });

  it("only lists valid ISBN-13s, for books on the shelf", () => {
    const ids = allBooks.map((b) => b.id);
    for (const [id, isbn] of Object.entries(ISBNS)) {
      expect(ids).toContain(id);
      expect(isbn).toMatch(/^\d{13}$/);
      expect([...isbn].reduce((sum, d, i) => sum + Number(d) * (i % 2 ? 3 : 1), 0) % 10, id).toBe(0);
    }
  });
});
