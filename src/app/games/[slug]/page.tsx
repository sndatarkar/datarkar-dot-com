import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GameClient } from "@/components/games/game-client";
import { GAMES } from "@/lib/games/registry";

type PageParams = { slug: string };

const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug);

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const game = gameBySlug((await params).slug);
  if (!game) return { title: "Game not found" };
  return {
    title: `${game.name} — ${game.tag}`,
    description: `${game.howto} A new puzzle every day.`,
    alternates: { canonical: `/games/${game.slug}` },
  };
}

export default async function GamePage({ params }: { params: Promise<PageParams> }) {
  const game = gameBySlug((await params).slug);
  if (!game) notFound();

  return (
    <section className="section-band mt-3">
      <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-2.5 sm:px-5">
        <Link href="/games" aria-label="Back to all games" className="nav-tile size-8 shrink-0">
          ←
        </Link>
        <span className="text-[14px] font-semibold">Games / {game.name}</span>
      </div>
      <GameClient game={game.key} />
    </section>
  );
}
