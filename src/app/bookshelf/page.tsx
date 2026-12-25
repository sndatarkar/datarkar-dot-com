import { bookListSchema, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { allBooks, library } from "@/lib/data/books";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Bookshelf } from "@/components/landing/bookshelf";
import { JsonLd } from "@/components/seo/json-ld";

const description =
  "The books on Shubham Datarkar's shelf in English, Hindi and Marathi, sorted by genre: startups, marketing, self-help, spirituality, fiction and poetry.";

export const metadata = buildMetadata({
  title: "Bookshelf by Genre & Language",
  description,
  ogTitle: "What's on my bookshelf",
  ogDescription: "Startups, sales, spirituality and Hindi fiction. Sorted by language, then genre.",
  path: "/bookshelf",
});

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function BookshelfPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Bookshelf", path: "/bookshelf" }]),
          bookListSchema({ name: "Shubham Datarkar's bookshelf", description, path: "/bookshelf", library }),
        ]}
      />
      <PageHero
        eyebrow="Bookshelf"
        title="On the shelf"
        description={`${allBooks.length} books in English, Hindi and Marathi, sorted by genre. Tap a spine to see the cover.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Bookshelf" }]}
        actions={library.map((l) => (
          <a
            key={l.code}
            href={`#${l.code}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-ui hover:text-brand"
          >
            {l.name}
            <span className="text-muted-foreground">{l.shelves.reduce((n, s) => n + s.books.length, 0)}</span>
          </a>
        ))}
      />
      {library.map((l) => (
        <Section key={l.code} id={l.code} bleed className="scroll-mt-20 border-b border-border last:border-b-0">
          <div className="border-b border-border bg-muted/30">
            <Container className="py-4">
              <h2 className="font-display text-lg font-semibold tracking-tight">{l.name}</h2>
            </Container>
          </div>
          <Container className="grid gap-x-12 gap-y-12 py-10 md:py-14 lg:grid-cols-2">
            {l.shelves.map((s) => (
              <div key={s.id} id={s.id} className="min-w-0 scroll-mt-20">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-base font-semibold tracking-tight">{s.genre}</h3>
                  <span className="shrink-0 text-xs text-muted-foreground">{plural(s.books.length, "book")}</span>
                </div>
                <Bookshelf books={s.books} />
              </div>
            ))}
          </Container>
        </Section>
      ))}
    </>
  );
}
