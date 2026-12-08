import type { Metadata } from "next";

import { BookshelfSection } from "@/components/bookshelf";
import { PageHeroBanner } from "@/components/page-hero-banner";
import { StickerIcon } from "@/components/sticker-icons";
import { bookshelf, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Bookshelf",
  description:
    "Books that shaped how Shubham Datarkar writes, markets and builds — pull a spine to read the note.",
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
        description="Books that shaped how I write, market and build. Pull a spine off the shelf to read why it stuck."
        statusLabel={`${bookshelf.length} books`}
        statusColor="#269CEF"
        emblemBg="#FFFFFF"
        emblemText="Bk"
        emblemIcon={<StickerIcon name="book" className="size-10" />}
        metaLine="Copywriting · Marketing · Building"
        primaryCta={{ label: "Recommend a book", href: `mailto:${site.email}?subject=Book%20recommendation`, external: true }}
      />
      <BookshelfSection />
    </>
  );
}
