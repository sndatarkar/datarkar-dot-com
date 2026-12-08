"use server";

import { rest } from "@/lib/counter";
import { puzzleDateISO, puzzleNumberFor } from "@/lib/games/daily";
import { judge, RULES } from "@/lib/games/judge";
import type { GameKey } from "@/lib/games/registry";
import type { GameStats } from "@/lib/games/stats";
import { supabaseServer } from "@/lib/supabase/server";

/**
 * Signed-in players: record today's finished puzzle in the old site's game_results
 * (same streaks as before), then return their cross-device stats. Signed out: null,
 * and the board keeps its browser-only stats. Safe to call repeatedly: submit_result
 * freezes a finished row, so a replayed call never double-counts.
 */
export async function syncResult(game: GameKey, puzzle: number, guesses: string[]): Promise<GameStats | null> {
  if (!(game in RULES) || !Array.isArray(guesses) || !guesses.every((g) => typeof g === "string")) return null;
  const sb = await supabaseServer();
  const user = sb && (await sb.auth.getUser()).data.user;
  if (!user) return null;

  try {
    const today = puzzleNumberFor(game);
    const status = judge(game, puzzle, guesses);
    // Today's puzzle, or yesterday's for someone finishing across midnight IST.
    if (status && (puzzle === today || puzzle === today - 1)) {
      // The write RPC is service-role only (old site's anti-forgery fix): the player
      // comes from the verified session above, the result from judge().
      await rest("rpc/submit_result", {
        method: "POST",
        body: JSON.stringify({
          p_user: user.id,
          p_game: game,
          p_puzzle: puzzle,
          p_date: puzzleDateISO(game, puzzle),
          p_status: status,
          p_guesses: guesses.length,
          p_guess_data: guesses,
        }),
      });
    }
    const rows = (await rest(
      `streaks?user_id=eq.${user.id}&game=eq.${game}&select=current_streak,max_streak,total_played,total_won`,
    )) as { current_streak: number; max_streak: number; total_played: number; total_won: number }[] | null;
    const s = rows?.[0];
    if (!s) return null;
    return {
      played: s.total_played,
      won: s.total_won,
      winRate: s.total_played ? Math.round((s.total_won / s.total_played) * 100) : 0,
      currentStreak: s.current_streak,
      maxStreak: s.max_streak,
    };
  } catch (e) {
    console.warn("[games] sync failed:", (e as Error).message);
    return null;
  }
}
