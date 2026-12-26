import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import { PostBody } from "@/components/post-body";
import { PostHeader, PostSubscribeCard } from "@/components/post-chrome";
import { categoryOf, getPost, getPosts, postHref, postsIn, type Post } from "@/lib/blog";
import { site } from "@/lib/content";

type PageParams = { category: string; slug: string };

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
// Setting openGraph/twitter here replaces the layout's, so the share image has to be named again.
const SHARE_IMAGE = "/opengraph-image";

function postJsonLd(post: Post, categoryLabel: string) {
  const url = `${siteUrl}${postHref(post)}`;
  const author = { "@type": "Person", name: site.name, url: siteUrl };
  const crumbs = [
    { name: "Home", item: siteUrl },
    { name: "Blog", item: `${siteUrl}/blog` },
    { name: categoryLabel, item: `${siteUrl}/blog/${post.category}` },
    { name: post.title, item: url },
  ];
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url,
      mainEntityOfPage: url,
      image: `${siteUrl}${SHARE_IMAGE}`,
      datePublished: post.date,
      dateModified: post.date,
      wordCount: post.words,
      articleSection: categoryLabel,
      keywords: post.tags,
      inLanguage: "en-IN",
      author,
      publisher: author,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
  ];
}

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { category, slug } = await params;
  const post = await getPost(category, slug);
  if (!post) return { title: "Post not found" };
  return {
    title: { absolute: post.title }, // the " — Shubham Datarkar" suffix pushes post titles past what search shows
    description: post.excerpt,
    alternates: { canonical: postHref(post) },
    openGraph: {
      type: "article",
      url: postHref(post),
      siteName: site.name,
      locale: "en_IN",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [siteUrl],
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, creator: site.handle, images: [SHARE_IMAGE] },
  };
}

// Reading params suspends; keeping it inside <Suspense> lets the frame render instantly.
export default function PostPage({ params }: { params: Promise<PageParams> }) {
  return (
    <Suspense fallback={<PostFrame crumb="Blog" />}>
      <PostView params={params} />
    </Suspense>
  );
}

async function PostView({ params }: { params: Promise<PageParams> }) {
  const { category, slug } = await params;
  const post = await getPost(category, slug);
  if (!post) notFound();
  const cat = categoryOf(post.category);
  const jsonLd = postJsonLd(post, cat?.label ?? post.category);

  // Older/newer within the same category, for the footer.
  const siblings = await postsIn(post.category);
  const i = siblings.findIndex((p) => p.slug === post.slug);
  const newer = siblings[i - 1];
  const older = siblings[i + 1];

  return (
    <PostFrame crumb={`Blog / ${cat?.label ?? post.category}`} backHref={`/blog/${post.category}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PostHeader post={post} categoryLabel={cat?.label ?? post.category} />
      <article className="px-4 pb-10 pt-6 sm:px-8">
        <PostBody blocks={post.body} />
      </article>
      <PostSubscribeCard />

      {(newer || older) && (
        <nav aria-label="More posts" className="grid border-t border-[var(--border)] sm:grid-cols-2">
          {[older && { p: older, label: "← Older" }, newer && { p: newer, label: "Newer →" }].map((n, k) =>
            n ? (
              <Link
                key={n.p.slug}
                href={postHref(n.p)}
                className={`block px-4 py-4 transition-colors hover:bg-[var(--accent)] sm:px-5 ${k === 1 ? "sm:border-l sm:border-[var(--border)] sm:text-right" : ""} ${k === 1 && older ? "border-t border-[var(--border)] sm:border-t-0" : ""}`}
              >
                <span className="font-mono text-[11px] text-[var(--muted-foreground)]">{n.label}</span>
                <span className="font-display mt-1 block text-[16px] leading-snug">{n.p.title}</span>
              </Link>
            ) : (
              <span key={k} className="hidden sm:block" />
            ),
          )}
        </nav>
      )}
    </PostFrame>
  );
}

function PostFrame({ crumb, backHref = "/blog", children }: { crumb: string; backHref?: string; children?: ReactNode }) {
  return (
    <section className="section-band mt-3">
      <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-2.5 sm:px-5">
        <Link href={backHref} aria-label="Back" className="nav-tile size-8 shrink-0">
          ←
        </Link>
        <span className="text-[14px] font-semibold">{crumb}</span>
      </div>
      {children}
    </section>
  );
}
