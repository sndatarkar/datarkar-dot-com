// ponytail: stats live in the visitor's browser only (no accounts). Each board
// already saves `${slug}:${puzzle}` → { status }; stats are derived from those keys.

export type PuzzleStatus = "playing" | "won" | "lost";

export type GameStats = {
  played: number;
  won: number;
  winRate: number;
  currentStreak: number;
  maxStreak: number;
};

/** Pure: stats from a puzzle-number → status map. A streak is consecutive daily
 *  wins; today's puzzle only counts once it is finished, so an unplayed today
 *  doesn't break yesterday's streak. */
export function computeStats(results: Record<number, PuzzleStatus>, today: number): GameStats {
  const finished = Object.entries(results).filter(([, s]) => s !== "playing");
  const played = finished.length;
  const won = finished.filter(([, s]) => s === "won").length;

  let currentStreak = 0;
  let day = results[today] === "won" || results[today] === "lost" ? today : today - 1;
  while (results[day] === "won") {
    currentStreak++;
    day--;
  }

  let maxStreak = 0;
  let run = 0;
  const wins = finished
    .filter(([, s]) => s === "won")
    .map(([n]) => Number(n))
    .sort((a, b) => a - b);
  wins.forEach((n, i) => {
    run = i > 0 && wins[i - 1] === n - 1 ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
  });

  return { played, won, winRate: played ? Math.round((won / played) * 100) : 0, currentStreak, maxStreak };
}

/** Read every saved puzzle for a game out of localStorage. Client only. */
export function readResults(slug: string): Record<number, PuzzleStatus> {
  const out: Record<number, PuzzleStatus> = {};
  const re = new RegExp(`^${slug}:(\\d+)$`);
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    const m = k?.match(re);
    if (!m) continue;
    try {
      const status = (JSON.parse(localStorage.getItem(k!) ?? "") as { status?: PuzzleStatus }).status;
      if (status) out[Number(m[1])] = status;
    } catch {
      // corrupt entry — ignore
    }
  }
  return out;
}
