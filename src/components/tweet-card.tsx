import Image from "next/image";

import { LikeButton } from "@/components/like-button";
import { StickerIcon } from "@/components/sticker-icons";
import { formatPostDate } from "@/lib/blog";
import type { Tweet } from "@/lib/tweets";

const LINK = "text-[var(--foreground)] underline decoration-[var(--brand-orange)] decoration-[1.5px] underline-offset-[3px]";

/** URLs become links; #tags and @mentions get weight (their old /community pages are gone). */
function Body({ text }: { text: string }) {
  return (
    <p className="mt-1 whitespace-pre-wrap break-words text-[15px] leading-relaxed">
      {text.split(/(https?:\/\/[^\s]+|[#@][\w-]+)/g).map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow" className={LINK}>
            {part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </a>
        ) : /^[#@]/.test(part) ? (
          <span key={i} className="font-semibold">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
}

const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export function TweetCard({ tweet }: { tweet: Tweet }) {
  const { meta } = tweet;
  return (
    <article className="flex gap-3 px-4 py-4 sm:px-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/profile.webp" // founder-only feed; the local photo saves a storage fetch per card
        alt=""
        className="size-10 shrink-0 rounded-full border-[1.5px] border-[var(--ink)] bg-[#0F1111] object-cover object-top"
      />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 text-[14px]">
          <span className="shrink-0 font-semibold">{tweet.name}</span>
          <StickerIcon name="verified" className="size-4" title="Verified" />
          <span className="min-w-0 truncate text-[var(--muted-foreground)] max-sm:hidden">@{tweet.username}</span>
          <span className="shrink-0 text-[var(--muted-foreground)]">· {formatPostDate(tweet.date)}</span>
        </p>

        {meta?.title && <h3 className="font-display mt-1 text-[17px] leading-snug">{meta.title}</h3>}

        {tweet.type === "quote" && tweet.body ? (
          <blockquote className="mt-2 border-l-[3px] border-[var(--brand-orange)] pl-3">
            <p className="whitespace-pre-wrap text-[17px] font-medium">{tweet.body}</p>
            {meta?.source && <footer className="mt-1 text-[13px] text-[var(--muted-foreground)]">— {meta.source}</footer>}
          </blockquote>
        ) : (
          tweet.body && <Body text={tweet.body} />
        )}

        {tweet.type === "link" && meta?.url && (
          <a
            href={meta.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="mt-2 block overflow-hidden rounded-xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {meta.link_image && <img src={meta.link_image} alt="" loading="lazy" className="h-40 w-full object-cover" />}
            <span className="block p-3">
              <span className="block font-mono text-[11px] uppercase text-[var(--muted-foreground)]">{hostOf(meta.url)}</span>
              <span className="mt-0.5 block font-semibold">{meta.link_title ?? meta.url}</span>
              {meta.link_desc && <span className="mt-0.5 line-clamp-2 block text-[13px] text-[var(--muted-foreground)]">{meta.link_desc}</span>}
            </span>
          </a>
        )}

        {tweet.images?.length ? (
          <div
            className={`mt-2 grid gap-1 overflow-hidden rounded-xl border-[1.5px] border-[var(--ink)] ${tweet.images.length > 1 ? "grid-cols-2" : ""}`}
          >
            {/* next/image: storage serves each file once, then the optimiser's cache does (egress). */}
            {tweet.images.length > 1
              ? tweet.images.slice(0, 4).map((src, i) => (
                  <div key={i} className="relative aspect-video">
                    <Image src={src} alt="" fill sizes="(max-width: 640px) 50vw, 300px" className="object-cover" />
                  </div>
                ))
              : (
                  <Image src={tweet.images[0]} alt="" width={1200} height={1200} sizes="(max-width: 640px) 100vw, 600px" className="h-auto w-full" />
                )}
          </div>
        ) : null}

        {tweet.youtubeId && (
          <a
            href={`https://www.youtube.com/watch?v=${tweet.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-2 block overflow-hidden rounded-xl border-[1.5px] border-[var(--ink)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${tweet.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
            <StickerIcon name="youtube" className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2" />
          </a>
        )}

        {tweet.poll?.options?.length ? (
          <ul className="mt-2 space-y-1.5">
            {tweet.poll.options.map((o) => (
              <li key={o.i} className="rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-[14px]">
                {o.label}
              </li>
            ))}
          </ul>
        ) : null}

        {tweet.tags?.length ? (
          <p className="mt-2 flex flex-wrap gap-1.5">
            {tweet.tags.map((t) => (
              <span key={t} className="pn-chip px-2 py-0.5 text-[12px]">
                #{t}
              </span>
            ))}
          </p>
        ) : null}

        <p className="mt-2.5 flex items-center gap-4 font-mono text-[12px] text-[var(--muted-foreground)]">
          <LikeButton postId={tweet.uuid} count={tweet.likes} />
          <span className="inline-flex items-center gap-1.5">
            <StickerIcon name="quote" className="size-4" /> {tweet.replies}
            <span className="sr-only">replies</span>
          </span>
        </p>
      </div>
    </article>
  );
}
