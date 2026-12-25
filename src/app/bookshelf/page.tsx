import type { Metadata } from "next";

import { BookRail, BookshelfSection } from "@/components/bookshelf";
import { PageHeroBanner } from "@/components/page-hero-banner";
import { StickerIcon } from "@/components/sticker-icons";
import { allBooks, library, shelfItems } from "@/lib/books";
import { site } from "@/lib/content";

const description =
  "The books on Shubham Datarkar's shelf in English, Hindi and Marathi, sorted by genre: startups, marketing, self-help, spirituality, fiction and poetry.";

export const metadata: Metadata = {
  title: "Bookshelf by Genre & Language",
  description,
  alternates: { canonical: "/bookshelf" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Shubham Datarkar's bookshelf",
  description,
  url: `${site.url}/bookshelf`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: allBooks.length,
    itemListElement: library
      .flatMap((l) => l.shelves.flatMap((s) => s.books.map((b) => ({ ...b, genre: s.genre, inLanguage: l.code }))))
      .map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Book",
          name: b.title,
          alternateName: b.roman,
          author: b.author?.split(" & ").map((name) => ({ "@type": "Person", name })),
          isbn: b.isbn,
          genre: b.genre,
          inLanguage: b.inLanguage,
        },
      })),
  },
};

const count = (n: number) => `${n} book${n === 1 ? "" : "s"}`;

export default function BookshelfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        backHref="/"
        backLabel="Bookshelf"
        title="Books on my shelf."
        subtitle="The reading behind the writing"
        description="My shelf in English, Hindi and Marathi, sorted by genre. Pull a spine to see the book."
        statusLabel={count(allBooks.length)}
        statusColor="#269CEF"
        emblemBg="#FFFFFF"
        emblemText="Bk"
        emblemIcon={<StickerIcon name="book" className="size-10" />}
        metaLine={library.map((l) => l.name).join(" · ")}
        primaryCta={{ label: "Recommend a book", href: `mailto:${site.email}?subject=Book%20recommendation`, external: true }}
        tabs={library.map((l) => ({
          label: `${l.name} ${l.shelves.reduce((n, s) => n + s.books.length, 0)}`,
          href: `#${l.code}`,
        }))}
      />
      <BookshelfSection heading="Favourites" />
      {library.map((l) => (
        <section key={l.code} id={l.code} className="section-band scroll-mt-16">
          <div className="section-header-bar">
            <h2 className="section-heading">{l.name}</h2>
          </div>
          <div className="grid gap-x-8 gap-y-8 px-5 py-7 sm:grid-cols-2 sm:px-6">
            {l.shelves.map((s, i) => (
              <div key={s.id} id={s.id} className="min-w-0 scroll-mt-16">
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="text-[14px] font-semibold">{s.genre}</h3>
                  <span className="shrink-0 text-[11.5px] text-[var(--muted-foreground)]">{count(s.books.length)}</span>
                </div>
                <BookRail books={shelfItems(s, i)} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
