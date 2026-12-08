import type { Metadata } from "next";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { PostList } from "@/components/post-list";
import { StickerIcon } from "@/components/sticker-icons";
import { blogTabs, getPosts } from "@/lib/blog";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog — Essays & Build in Public",
  description:
    "Essays on SEO, performance marketing, content, AI and SaaS — plus the Build in Public series on rebuilding Book A Sloth.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="Blog"
        title="Thinking, in public."
        subtitle="Essays, playbooks and field notes"
        description="Systems, receipts and the occasional contrarian take on SEO, ads, content, AI and building software."
        statusLabel={`${posts.length} posts`}
        statusColor="#FE5100"
        emblemBg="#FFFFFF"
        emblemText="Bl"
        emblemIcon={<StickerIcon name="essay" className="size-10" />}
        metaLine={blogTabs(posts).slice(1).map((t) => t.label).join(" · ")}
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
        tabs={blogTabs(posts)}
      />
      <PostList posts={posts} title="All posts" />
    </>
  );
}
