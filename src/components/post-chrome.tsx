import { CopyLinkButton } from "@/components/copy-link-button";
import { StickerIcon } from "@/components/sticker-icons";
import { CATEGORY_STYLE, formatPostDate, newsletter, readMins, type Post } from "@/lib/blog";
import { profile, site } from "@/lib/content";

/*
 * Newsletter-style chrome around a blog post: publication bar + cover + byline on top,
 * an "Enjoyed this article?" subscribe card at the bottom.
 */

// ponytail: no subscribe backend yet; mailto until a list provider is wired in.
const subscribeHref = `mailto:${site.email}?subject=${encodeURIComponent(`Subscribe me to ${newsletter.name}`)}`;

function Emblem({ className = "size-10" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-[var(--radius-card)] border-[1.5px] border-[var(--ink)] bg-[#FFCC1C] ${className}`}>
      <StickerIcon name="essay" className="size-[60%]" />
    </span>
  );
}

function SubscribeButton({ large = false }: { large?: boolean }) {
  return (
    <a href={subscribeHref} className={`pn-btn-primary rounded-full ${large ? "h-11 px-6 text-[15px]" : "h-8 px-3.5 text-[13px]"}`}>
      + Subscribe
    </a>
  );
}

export function PostHeader({ post, categoryLabel }: { post: Post; categoryLabel: string }) {
  const style = CATEGORY_STYLE[post.category] ?? { color: "#FE5100", icon: "essay" as const };
  return (
    <>
      {/* Publication bar */}
      <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
        <Emblem />
        <div className="min-w-0 flex-1">
          <p className="font-display truncate text-[15px] leading-tight">{newsletter.name}</p>
          <p className="truncate font-mono text-[11px] text-[var(--muted-foreground)]">{newsletter.claim}</p>
        </div>
        <SubscribeButton />
      </div>

      {/* Cover: category colour, dotted paper texture, sticker + series name */}
      <div className="px-4 pt-5 sm:px-8">
        <div
          className="relative mx-auto flex aspect-[2.4/1] max-w-[68ch] items-center gap-4 overflow-hidden rounded-[var(--radius-card)] border-[1.5px] border-[var(--ink)] px-6 sm:gap-6 sm:px-10"
          style={{
            backgroundColor: style.color,
            backgroundImage: "radial-gradient(rgb(0 0 0 / 0.14) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#24272b] bg-white sm:size-24">
            <StickerIcon name={style.icon} className="size-9 sm:size-14" />
          </span>
          <div className="min-w-0 text-[#24272b]">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] sm:text-[12px]">{newsletter.name}</p>
            <p className="font-display mt-1 text-[26px] leading-none sm:text-[44px]">{categoryLabel}</p>
          </div>
        </div>
      </div>

      {/* Title + byline */}
      <header className="mx-auto max-w-[68ch] px-4 pt-6 sm:box-content sm:px-8">
        <h1 className="text-[30px] leading-[1.1] sm:text-[38px]">{post.title}</h1>
        <div className="mt-4 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.webp" alt="" className="size-11 shrink-0 rounded-full border-[1.5px] border-[var(--ink)] bg-[#0F1111] object-cover object-top" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[14px] font-semibold">
              {profile.displayName}
              <StickerIcon name="verified" className="size-4" />
            </p>
            <p className="truncate text-[12.5px] text-[var(--muted-foreground)]">{profile.role} · {profile.location}</p>
          </div>
          <CopyLinkButton />
        </div>
        <p className="mt-3 border-b border-[var(--border)] pb-5 font-mono text-[11.5px] text-[var(--muted-foreground)]">
          {formatPostDate(post.date)} · {readMins(post.words)} min read
        </p>
      </header>
    </>
  );
}

export function PostSubscribeCard() {
  return (
    <section aria-label={`Subscribe to ${newsletter.name}`} className="border-t border-[var(--border)] px-4 py-10 text-center sm:px-8">
      <h2 className="text-[26px] leading-tight">Enjoyed this article?</h2>
      <p className="mt-1 text-[15px] text-[var(--muted-foreground)]">Subscribe to never miss an issue.</p>

      {/* Emblem sits on a hairline, like a seal */}
      <div className="relative mx-auto mt-6 max-w-md">
        <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--border)]" aria-hidden />
        <Emblem className="relative mx-auto size-20" />
      </div>

      <p className="font-display mt-4 text-[20px]">{newsletter.name}</p>
      <p className="mx-auto mt-1 max-w-sm text-[14px] text-[var(--muted-foreground)]">{newsletter.promise}</p>
      <p className="mt-2 font-mono text-[11.5px] text-[var(--muted-foreground)]">
        {newsletter.claim} · {newsletter.cadence}
      </p>
      <div className="mt-5 flex justify-center">
        <SubscribeButton large />
      </div>
    </section>
  );
}
