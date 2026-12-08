import Link from "next/link";

import { categoryOf, formatPostDate, postHref, readMins, type Post } from "@/lib/blog";

export function PostList({ posts, title, showCategory = true }: { posts: Post[]; title: string; showCategory?: boolean }) {
  return (
    <section className="section-band">
      <div className="section-header-bar flex items-center justify-between">
        <h2 className="section-heading">{title}</h2>
        <span className="font-mono text-[11px] text-[var(--muted-foreground)]">{posts.length} posts</span>
      </div>
      <ul className="divide-y divide-[var(--border)]">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={postHref(post)} className="group block px-4 py-4 transition-colors hover:bg-[var(--accent)] sm:px-5">
              <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                {formatPostDate(post.date)}
                {showCategory && ` · ${categoryOf(post.category)?.label ?? post.category}`} · {readMins(post.words)} min read
              </p>
              <h3 className="font-display mt-1 text-[18px] leading-snug text-[var(--foreground)]">{post.title}</h3>
              <p className="mt-1 line-clamp-2 text-[14px] text-[var(--muted-foreground)]">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
