import type { Metadata } from "next";

import { PageHeroBanner } from "@/components/page-hero-banner";
import { StickerIcon } from "@/components/sticker-icons";
import { TweetCard } from "@/components/tweet-card";
import { site } from "@/lib/content";
import { getTweets } from "@/lib/tweets";

export const metadata: Metadata = {
  title: "Tweets — Short notes & build in public",
  description: "Short notes, links and build-in-public updates from Shubham Datarkar.",
  alternates: { canonical: "/tweets" },
};

export default async function TweetsPage() {
  const tweets = await getTweets();
  return (
    <>
      <PageHeroBanner
        backHref="/"
        backLabel="Tweets"
        title="Thinking out loud."
        subtitle="Short notes and build-in-public updates"
        description="The small stuff that doesn't make a blog post: links, half-formed ideas and what shipped this week."
        statusLabel={`${tweets.length} tweets`}
        statusColor="#FE5100"
        emblemBg="#FFFFFF"
        emblemText="Tw"
        emblemIcon={<StickerIcon name="spark" className="size-10" />}
        metaLine="Notes · Links · Build in public"
        primaryCta={{ label: "Book a call", href: site.bookingUrl, external: true }}
      />
      <section className="section-band">
        <div className="section-header-bar flex items-center justify-between">
          <h2 className="section-heading">Latest</h2>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">{tweets.length} tweets</span>
        </div>
        {tweets.length ? (
          <div className="divide-y divide-[var(--border)]">
            {tweets.map((t) => (
              <TweetCard key={t.id} tweet={t} />
            ))}
          </div>
        ) : (
          <p className="px-4 py-16 text-center text-[14px] text-[var(--muted-foreground)]">No tweets yet.</p>
        )}
      </section>
    </>
  );
}
