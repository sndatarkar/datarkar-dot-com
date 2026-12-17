import { cacheLife } from "next/cache";

import { rest } from "./counter";
import snapshot from "./tweets.json";

/*
 * Tweets: Shubham's own top-level posts from the old site's Supabase `community_posts`
 * (the /community feed). src/lib/tweets.json (raw rows saved from the same query on 2026-12-17) is the
 * fallback when Supabase is down, like posts.json for the blog. Visitors can like (src/lib/tweet-likes.ts); no replies, reblogs or poll votes.
 */

export type Tweet = {
  id: string;
  /** community_posts.id: what likes point at. */
  uuid: string;
  type: "text" | "image" | "poll" | "youtube" | "quote" | "link" | "chat";
  body: string | null;
  images: string[] | null;
  youtubeId: string | null;
  poll: { options: { i: number; label: string }[] } | null;
  meta: { title?: string; source?: string; url?: string; link_title?: string; link_desc?: string; link_image?: string } | null;
  tags: string[] | null;
  likes: number;
  replies: number;
  date: string;
  name: string;
  username: string;
};

type Row = {
  id: string;
  public_id: number;
  type: Tweet["type"];
  body: string | null;
  images: string[] | null;
  youtube_id: string | null;
  poll: Tweet["poll"];
  meta: Tweet["meta"];
  tags: string[] | null;
  up_count: number;
  reply_count: number;
  publish_at: string;
  profiles: { username: string; display_name: string | null };
};

// The secret key bypasses RLS, so every visibility rule the old site's
// community_visible_public() applied is spelled out here.
const QUERY = [
  "select=id,public_id,type,body,images,youtube_id,poll,meta,tags,up_count,reply_count,publish_at,profiles!community_posts_user_id_fkey!inner(username,display_name,is_founder)",
  "profiles.is_founder=is.true",
  "parent_id=is.null",
  "reblog_of=is.null",
  "hidden=is.false",
  "deleted_at=is.null",
  "audience=eq.everyone",
  "order=publish_at.desc",
  // ponytail: newest 30 only (1,500+ exist, and Supabase egress is tight); add "older" paging when wanted.
  "limit=30",
].join("&");

/** Newest first. Serves the saved snapshot when Supabase isn't configured or the read fails. */
export async function getTweets(): Promise<Tweet[]> {
  "use cache";
  let rows = snapshot as Row[];
  try {
    const now = encodeURIComponent(new Date().toISOString());
    const live = (await rest(`community_posts?${QUERY}&publish_at=lte.${now}`)) as Row[] | null;
    if (live) rows = live;
    cacheLife("hours"); // egress: one Supabase read per hour; likes adjust client-side
  } catch (e) {
    console.warn("[tweets] Supabase read failed, using tweets.json:", (e as Error).message);
    cacheLife("minutes"); // retry soon instead of keeping the fallback for an hour
  }
  return rows.map((r) => ({
    id: String(r.public_id),
    uuid: r.id,
    type: r.type,
    body: r.body,
    images: r.images,
    youtubeId: r.youtube_id,
    poll: r.poll,
    meta: r.meta,
    tags: r.tags,
    likes: r.up_count,
    replies: r.reply_count,
    date: r.publish_at,
    name: r.profiles.display_name || r.profiles.username,
    username: r.profiles.username,
  }));
}
