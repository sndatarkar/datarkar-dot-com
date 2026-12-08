"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { StickerIcon } from "@/components/sticker-icons";
import { myLikes, toggleLike } from "@/lib/tweet-likes";
import { useViewer } from "@/lib/use-viewer";

// One fetch of the visitor's likes per page, shared by every button.
let mine: { user: string; ids: Promise<Set<string>> } | null = null;
const likedSet = (user: string) => {
  if (mine?.user !== user) mine = { user, ids: myLikes().then((ids) => new Set(ids)) };
  return mine.ids;
};

export function LikeButton({ postId, count }: { postId: string; count: number }) {
  const viewer = useViewer();
  const router = useRouter();
  const userId = viewer?.id;
  // `base` = liked when the page loaded (already inside the cached count); `liked` = now.
  // Keyed by user, so signing out (or in as someone else) drops the old state.
  const [state, setLike] = useState({ user: "", liked: false, base: false });
  const like = state.user === userId ? state : { liked: false, base: false };
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let live = true;
    void likedSet(userId).then((ids) => live && setLike({ user: userId, liked: ids.has(postId), base: ids.has(postId) }));
    return () => {
      live = false;
    };
  }, [userId, postId]);

  async function onClick() {
    if (viewer === null) return router.push("/login?next=/tweets");
    if (!userId || busy) return;
    const was = like.liked;
    setBusy(true);
    setLike({ user: userId, liked: !was, base: like.base }); // optimistic
    const now = await toggleLike(postId);
    setBusy(false);
    setLike({ user: userId, liked: now ?? was, base: like.base });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={like.liked}
      aria-label={like.liked ? "Unlike" : "Like"}
      className={`inline-flex items-center gap-1.5 rounded-full transition-transform active:scale-[0.97] ${like.liked ? "font-semibold text-[var(--foreground)]" : ""}`}
    >
      <StickerIcon name="heart" className={`size-4 ${like.liked ? "" : "opacity-45 grayscale"}`} />
      {Math.max(0, count + Number(like.liked) - Number(like.base))}
    </button>
  );
}
