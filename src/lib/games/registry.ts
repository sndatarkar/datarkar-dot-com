import type { StickerIconName } from "@/components/sticker-icons";

export type GameKey = "alfazy" | "hit_and_blow" | "integra";

export type GameConfig = {
  key: GameKey;
  slug: string;
  name: string;
  tag: string;
  howto: string;
  icon: StickerIconName;
};

/** Single source of truth for the games on /games. Add a game = one entry here. */
export const GAMES: GameConfig[] = [
  {
    key: "alfazy",
    slug: "alfazy",
    name: "Alfazy",
    tag: "Guess the 5-letter word",
    howto: "Guess the hidden 5-letter word in six tries. Green = right spot, yellow = in the word, grey = not in it.",
    icon: "essay",
  },
  {
    key: "hit_and_blow",
    slug: "hit-and-blow",
    name: "Hit and Blow",
    tag: "Crack the 4-digit code",
    howto: "Crack the 4-digit code (unique digits, no leading 0) in nine tries. Hit = right digit, right spot. Blow = right digit, wrong spot.",
    icon: "target",
  },
  {
    key: "integra",
    slug: "integra",
    name: "Integra",
    tag: "Guess the hidden equation",
    howto: "Guess the hidden 7-character equation in six tries. Every guess must be a true equation. × and ÷ go before + and −.",
    icon: "chart",
  },
];

export function gameByKey(key: GameKey): GameConfig {
  return GAMES.find((g) => g.key === key)!;
}
