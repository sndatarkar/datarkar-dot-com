"use server";

import { supabaseServer } from "@/lib/supabase/server";

// Likes are the old site's community_votes rows (value 1); a trigger keeps
// community_posts.up_count in step. Runs as the visitor, so RLS limits every
// read and write to their own votes.
// ponytail: no per-user rate limit (old site had one); add it if like-spam shows up.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function viewer() {
  const sb = await supabaseServer();
  const user = sb && (await sb.auth.getUser()).data.user;
  return sb && user ? { sb, user } : null;
}

/** Post ids the visitor has liked. */
export async function myLikes(): Promise<string[]> {
  const v = await viewer();
  if (!v) return [];
  const { data } = await v.sb.from("community_votes").select("post_id").eq("user_id", v.user.id).eq("value", 1);
  return (data ?? []).map((r) => r.post_id as string);
}

/** Like or unlike. Returns the new liked state, or null when signed out / it failed. */
export async function toggleLike(postId: string): Promise<boolean | null> {
  if (!UUID.test(postId)) return null;
  const v = await viewer();
  if (!v) return null;
  const mine = v.sb.from("community_votes");
  const { data: existing } = await mine.select("value").eq("post_id", postId).eq("user_id", v.user.id).maybeSingle();
  const { error } = existing
    ? await v.sb.from("community_votes").delete().eq("post_id", postId).eq("user_id", v.user.id)
    : await v.sb.from("community_votes").insert({ post_id: postId, user_id: v.user.id, value: 1 });
  return error ? null : !existing;
}
