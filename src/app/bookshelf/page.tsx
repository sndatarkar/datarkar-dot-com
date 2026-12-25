import type { Metadata } from "next";

import { LibraryShelves } from "@/components/library-shelves";
import { PageHeroBanner } from "@/components/page-hero-banner";
import { StickerIcon } from "@/components/sticker-icons";
import { site } from "@/lib/content";
import { allBooks, countBooks, ISBNS, library } from "@/lib/library";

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
          author: b.author ? b.author.split(" & ").map((name) => ({ "@type": "Person", name })) : undefined,
          isbn: ISBNS[b.id],
          genre: b.genre,
          inLanguage: b.inLanguage,
        },
      })),
  },
};

export default function BookshelfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        backHref="/"
        backLabel="Bookshelf"
        title="Books on my shelf."
        subtitle="The reading behind the writing"
        description="Books that shaped how I write, market and build, sorted by language and genre. Pull a spine off the shelf to see its cover."
        statusLabel={`${allBooks.length} books`}
        statusColor="#269CEF"
        emblemBg="#FFFFFF"
        emblemText="Bk"
        emblemIcon={<StickerIcon name="book" className="size-10" />}
        metaLine="English · Hindi · Marathi"
        primaryCta={{ label: "Recommend a book", href: `mailto:${site.email}?subject=Book%20recommendation`, external: true }}
        tabs={library.map((l) => ({ label: `${l.language} ${countBooks(l)}`, href: `#${l.code}` }))}
      />
      {library.map((section) => (
        <section key={section.code} id={section.code} className="section-band mt-3 scroll-mt-16">
          <div className="section-header-bar flex items-center justify-between">
            <h2 className="section-heading">{section.language}</h2>
            <span className="text-[11px] text-[var(--muted-foreground)]">{countBooks(section)} books</span>
          </div>
          <LibraryShelves section={section} />
        </section>
      ))}
    </>
  );
}
