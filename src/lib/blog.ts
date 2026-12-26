import { cacheLife } from "next/cache";

import type { StickerIconName } from "@/components/sticker-icons";
import { rest } from "./counter";
import raw from "./posts.json";

/*
 * Blog posts, read live from the old site's Supabase `posts` table. src/lib/posts.json
 * (the old seed files) is the fallback when Supabase isn't configured or is down.
 * Only the block types those posts actually use are typed.
 */

/** Marks: "a" link, "b" bold, "i" italic. Anything else renders as plain text. */
export type Inline = string | { t: "a"; text: string; href: string } | { t: string; text?: string };
export type RichText = string | Inline[];
export type ListItem = RichText | { text: RichText; items: RichText[] };

export type Block =
  | { type: "lead" | "p"; text: RichText }
  | { type: "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: ListItem[] }
  | { type: "quote"; text: RichText; cite?: string }
  | { type: "callout"; variant?: string; title?: string; text: RichText }
  | { type: "table"; caption: string; head: string[]; rows: RichText[][] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  words: number;
  featured: boolean;
  date: string;
  body: Block[];
};

export const BLOG_CATEGORIES = [
  { slug: "build-in-public", label: "Build in Public", description: "Rebuilding Book A Sloth in real time — field notes from shipping a SaaS." },
  { slug: "seo", label: "SEO", description: "Audits, architecture, and compounding organic growth." },
  { slug: "performance", label: "Performance", description: "Paid acquisition, ad copy, ROAS, and creative testing." },
  { slug: "content", label: "Content", description: "Editorial systems, copywriting, and distribution." },
  { slug: "ai", label: "AI", description: "Workflows, prompting, and automation that ships." },
  { slug: "saas", label: "SaaS", description: "Building, pricing, and growing internet products." },
  { slug: "founder", label: "Founder", description: "Operating ventures, mental models, and lessons from the field." },
  { slug: "updates", label: "Updates", description: "The daily log — what shipped, what broke, and what it taught me." },
] as const;

type Row = Omit<Post, "date"> & { published_at: string };
const COLS = "slug,title,excerpt,category,tags,words,featured,body,published_at";

/** Visible posts, newest first. Cached for an hour, so scheduled posts appear within the hour. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  let failed = false;
  try {
    // The secret key bypasses RLS, so filter to published posts here (drafts have no published_at).
    const now = new Date().toISOString();
    const rows = (await rest(
      `posts?select=${COLS}&published_at=lte.${encodeURIComponent(now)}&order=published_at.desc`,
    )) as Row[] | null;
    if (rows?.length) {
      cacheLife("hours");
      return rows.map(({ published_at, ...p }) => ({ ...p, date: published_at }));
    }
  } catch (e) {
    failed = true;
    console.warn("[blog] Supabase read failed, using posts.json:", (e as Error).message);
  }
  if (failed) cacheLife("minutes"); // retry soon instead of keeping the fallback for an hour
  else cacheLife("hours");
  return [...(raw as Post[])].sort((a, b) => b.date.localeCompare(a.date));
}

export const categoryOf = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug);
export const postsIn = async (category: string) => (await getPosts()).filter((p) => p.category === category);
export const getPost = async (category: string, slug: string) =>
  (await getPosts()).find((p) => p.category === category && p.slug === slug);
export const postHref = (p: Pick<Post, "category" | "slug">) => `/blog/${p.category}/${p.slug}`;

export const readMins = (words: number) => Math.max(1, Math.round(words / 220));
export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** Hero tabs shared by /blog and /blog/[category]: only categories that have posts. */
export const blogTabs = (posts: Post[], active?: string) => [
  { label: "All", href: "/blog", active: !active },
  ...BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c.slug)).map((c) => ({
    label: c.label,
    href: `/blog/${c.slug}`,
    active: c.slug === active,
  })),
];

/** Newsletter the blog publishes as (name/promise/claim carried over from the old site). */
export const newsletter = {
  name: "The Builders List",
  promise: "Clear thinking for people building real things.",
  claim: "3,000+ builders subscribed",
  cadence: "One email per fortnight",
} as const;

/** Cover colour + sticker per category, from the brand palette. */
export const CATEGORY_STYLE: Record<string, { color: string; icon: StickerIconName }> = {
  "build-in-public": { color: "#FE5100", icon: "layers" },
  seo: { color: "#269CEF", icon: "search" },
  performance: { color: "#4AB765", icon: "chart" },
  content: { color: "#FFCC1C", icon: "pen" },
  ai: { color: "#FF4D93", icon: "spark" },
  saas: { color: "#269CEF", icon: "layers" },
  founder: { color: "#FE5100", icon: "target" },
  updates: { color: "#4AB765", icon: "calendar-check" },
};
