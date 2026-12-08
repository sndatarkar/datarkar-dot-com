import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { PostList } from "@/components/post-list";
import { StickerIcon } from "@/components/sticker-icons";
import { BLOG_CATEGORIES, blogTabs, categoryOf, getPosts } from "@/lib/blog";
import { site } from "@/lib/content";

type PageParams = { category: string };

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const cat = categoryOf((await params).category);
  if (!cat) return { title: "Category not found" };
  return { title: `${cat.label} — Blog`, description: cat.description, alternates: { canonical: `/blog/${cat.slug}` } };
}

// Reading params suspends; keeping it inside <Suspense> keeps navigation instant.
export default function CategoryPage({ params }: { params: Promise<PageParams> }) {
  return (
    <Suspense fallback={<section className="section-band mt-3 h-64" />}>
      <Category params={params} />
    </Suspense>
  );
}

async function Category({ params }: { params: Promise<PageParams> }) {
  const cat = categoryOf((await params).category);
  if (!cat) notFound();
  const all = await getPosts();
  const list = all.filter((p) => p.category === cat.slug);
  return (
    <>
      <PageHeroBanner
        backHref="/blog"
        backLabel={`Blog / ${cat.label}`}
        title={cat.label}
        subtitle="Blog category"
        description={cat.description}
        statusLabel={`${list.length} posts`}
        statusColor="#FE5100"
        emblemBg="#FFFFFF"
        emblemText="Bl"
        emblemIcon={<StickerIcon name="essay" className="size-10" />}
        metaLine={blogTabs(all).slice(1).map((t) => t.label).join(" · ")}
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
        tabs={blogTabs(all, cat.slug)}
      />
      <PostList posts={list} title={`${cat.label} posts`} showCategory={false} />
    </>
  );
}
