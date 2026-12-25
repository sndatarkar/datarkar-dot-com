import type { Metadata } from "next";

import { LibraryShelves } from "@/components/library-shelves";
import { PageHeroBanner } from "@/components/page-hero-banner";
import { StickerIcon } from "@/components/sticker-icons";
import { site } from "@/lib/content";
import { allBooks, countBooks, library } from "@/lib/library";

export const metadata: Metadata = {
  title: "Bookshelf",
  description:
    "The books on Shubham Datarkar's shelf, in English, Hindi and Marathi, sorted by genre.",
  alternates: { canonical: "/bookshelf" },
};

export default function BookshelfPage() {
  return (
    <>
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
