import * as alfazy from "./alfazy";
import * as hitAndBlow from "./hit-and-blow";
import * as integra from "./integra";
import type { GameKey } from "./registry";

export const RULES: Record<GameKey, { answer: (n: number) => string; valid: (g: string) => boolean; max: number }> = {
  alfazy: { answer: alfazy.answerFor, valid: alfazy.isValidGuess, max: alfazy.ALFAZY.maxGuesses },
  integra: { answer: integra.answerFor, valid: integra.isValidGuess, max: integra.INTEGRA.maxGuesses },
  hit_and_blow: { answer: hitAndBlow.secretFor, valid: hitAndBlow.isValidGuess, max: hitAndBlow.HIT_AND_BLOW.maxGuesses },
};

/** Won/lost from the guesses alone, never from the client's say-so. null = not a finished, honest board. */
export function judge(game: GameKey, puzzle: number, guesses: string[]): "won" | "lost" | null {
  const { answer, valid, max } = RULES[game];
  const target = answer(puzzle);
  if (!guesses.length || guesses.length > max || !guesses.every(valid)) return null;
  const hit = guesses.indexOf(target);
  if (hit === guesses.length - 1) return "won";
  if (hit === -1 && guesses.length === max) return "lost";
  return null;
}
