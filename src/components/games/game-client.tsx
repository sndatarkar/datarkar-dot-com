"use client";

import { useMemo, useState } from "react";

import * as alfazy from "@/lib/games/alfazy";
import * as hitAndBlow from "@/lib/games/hit-and-blow";
import * as integra from "@/lib/games/integra";
import type { GameKey } from "@/lib/games/registry";
import type { PuzzleStatus } from "@/lib/games/stats";
import {
  GameFrame,
  Keyboard,
  Tile,
  useKeyboard,
  useSavedState,
  useTodayPuzzle,
  useToast,
  type KeyDef,
  type TileState,
} from "@/components/games/game-ui";

/* ------------------------------------------------------------------ */
/*  Tile games: Alfazy (word) and Integra (equation) share one board.  */
/* ------------------------------------------------------------------ */

type TileGame = {
  key: "alfazy" | "integra";
  slug: string;
  length: number;
  maxGuesses: number;
  rows: KeyDef[][];
  allowed: (k: string) => boolean;
  answerFor: (n: number) => string;
  scoreGuess: (g: string, a: string) => TileState[];
  isValidGuess: (g: string) => boolean;
  shareGrid: (rows: TileState[][]) => string;
  show: (ch: string) => string;
  invalid: string;
  noun: string;
};

const MATH: Record<string, string> = { "*": "×", "/": "÷" };

const TILE_GAMES: Record<TileGame["key"], TileGame> = {
  alfazy: {
    key: "alfazy",
    slug: "alfazy",
    length: alfazy.ALFAZY.length,
    maxGuesses: alfazy.ALFAZY.maxGuesses,
    rows: [
      [..."qwertyuiop"].map((c) => ({ label: c, value: c })),
      [..."asdfghjkl"].map((c) => ({ label: c, value: c })),
      [
        { label: "⏎", value: "enter", wide: true },
        ...[..."zxcvbnm"].map((c) => ({ label: c, value: c })),
        { label: "⌫", value: "back", wide: true },
      ],
    ],
    allowed: (k) => /^[a-z]$/.test(k),
    answerFor: alfazy.answerFor,
    scoreGuess: alfazy.scoreGuess,
    isValidGuess: alfazy.isValidGuess,
    shareGrid: alfazy.shareGrid,
    show: (ch) => ch,
    invalid: "Not a valid word",
    noun: "word",
  },
  integra: {
    key: "integra",
    slug: "integra",
    length: integra.INTEGRA.length,
    maxGuesses: integra.INTEGRA.maxGuesses,
    rows: [
      [..."0123456789"].map((c) => ({ label: c, value: c })),
      [
        { label: "⏎", value: "enter", wide: true },
        ...["+", "-", "*", "/", "="].map((c) => ({ label: MATH[c] ?? c, value: c })),
        { label: "⌫", value: "back", wide: true },
      ],
    ],
    allowed: (k) => /^[0-9+\-*/=]$/.test(k),
    answerFor: integra.answerFor,
    scoreGuess: integra.scoreGuess,
    isValidGuess: integra.isValidGuess,
    shareGrid: integra.shareGrid,
    show: (ch) => MATH[ch] ?? ch,
    invalid: "Not a valid equation",
    noun: "equation",
  },
};

const RANK: Record<TileState, number> = { correct: 3, present: 2, absent: 1 };

function TileBoard({ cfg, puzzle }: { cfg: TileGame; puzzle: number }) {
  const answer = cfg.answerFor(puzzle);
  const [saved, setSaved] = useSavedState<{ guesses: string[]; status: PuzzleStatus }>(
    `${cfg.slug}:${puzzle}`,
    { guesses: [], status: "playing" },
  );
  const { guesses, status } = saved;
  const [current, setCurrent] = useState("");
  const [shake, setShake] = useState(0);
  const [toast, flash] = useToast();

  const rows = guesses.map((g) => cfg.scoreGuess(g, answer));

  function submit() {
    if (current.length !== cfg.length || !cfg.isValidGuess(current)) {
      setShake((n) => n + 1);
      return flash(current.length !== cfg.length ? `Fill all ${cfg.length} tiles` : cfg.invalid);
    }
    const next = [...guesses, current];
    const won = cfg.scoreGuess(current, answer).every((t) => t === "correct");
    setSaved({ guesses: next, status: won ? "won" : next.length >= cfg.maxGuesses ? "lost" : "playing" });
    setCurrent("");
  }

  function onKey(k: string) {
    if (status !== "playing") return;
    if (k === "enter") return submit();
    if (k === "back") return setCurrent((c) => c.slice(0, -1));
    if (current.length < cfg.length && cfg.allowed(k)) setCurrent((c) => c + k);
  }

  useKeyboard(onKey, (e) => {
    const k = e.key.toLowerCase();
    return cfg.allowed(k) ? k : null;
  });

  const keyStates: Record<string, TileState> = {};
  guesses.forEach((g, r) =>
    [...g].forEach((ch, i) => {
      const t = rows[r][i];
      if (!keyStates[ch] || RANK[t] > RANK[keyStates[ch]]) keyStates[ch] = t;
    }),
  );

  const shown = [...answer].map(cfg.show).join("");

  return (
    <GameFrame
      game={cfg.key}
      puzzle={puzzle}
      status={status}
      tries={guesses.length}
      maxGuesses={cfg.maxGuesses}
      resultLine={status === "won" ? `Solved in ${guesses.length}/${cfg.maxGuesses}.` : `The ${cfg.noun} was ${shown.toUpperCase()}.`}
      grid={cfg.shareGrid(rows)}
      guesses={guesses}
      toast={toast}
    >
      <div className="grid gap-1.5" style={{ width: `min(100%, ${cfg.length * 3.25}rem)` }}>
        {Array.from({ length: cfg.maxGuesses }).map((_, r) => {
          const text = r < guesses.length ? guesses[r] : r === guesses.length ? current : "";
          const isInput = r === guesses.length;
          return (
            <div
              key={isInput ? `input-${shake}` : `row-${r}`}
              className={`grid gap-1.5 ${isInput && shake ? "animate-shake" : ""}`}
              style={{ gridTemplateColumns: `repeat(${cfg.length}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: cfg.length }).map((_, c) => (
                <Tile
                  key={c}
                  state={rows[r]?.[c]}
                  char={text[c] ? cfg.show(text[c]) : ""}
                  flip={r === guesses.length - 1}
                  delay={c * 0.08}
                />
              ))}
            </div>
          );
        })}
      </div>

      {status === "playing" && <Keyboard rows={cfg.rows} keyStates={keyStates} onKey={onKey} />}
    </GameFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Hit and Blow: 4-digit code, hits/blows feedback per guess.         */
/* ------------------------------------------------------------------ */

type HBRow = { guess: string; hits: number; blows: number };

const HB_ROWS: KeyDef[][] = [
  [..."12345"].map((c) => ({ label: c, value: c })),
  [..."67890"].map((c) => ({ label: c, value: c })),
  [
    { label: "⏎", value: "enter", wide: true },
    { label: "⌫", value: "back", wide: true },
  ],
];

function HitAndBlowBoard({ puzzle }: { puzzle: number }) {
  const { HIT_AND_BLOW, secretFor, scoreGuess, isWin, isValidGuess, shareSummary } = hitAndBlow;
  const secret = secretFor(puzzle);
  const [saved, setSaved] = useSavedState<{ history: HBRow[]; status: PuzzleStatus }>(
    `hit-and-blow:${puzzle}`,
    { history: [], status: "playing" },
  );
  const { history, status } = saved;
  const guessList = useMemo(() => history.map((r) => r.guess), [history]);
  const [current, setCurrent] = useState("");
  const [toast, flash] = useToast();

  function submit() {
    if (!isValidGuess(current)) return flash("4 unique digits, no leading 0");
    const { hits, blows } = scoreGuess(current, secret);
    const next = [...history, { guess: current, hits, blows }];
    setSaved({
      history: next,
      status: isWin(hits) ? "won" : next.length >= HIT_AND_BLOW.maxGuesses ? "lost" : "playing",
    });
    setCurrent("");
  }

  function onKey(k: string) {
    if (status !== "playing") return;
    if (k === "enter") return submit();
    if (k === "back") return setCurrent((c) => c.slice(0, -1));
    if (current.length < HIT_AND_BLOW.length && /^\d$/.test(k)) setCurrent((c) => c + k);
  }

  useKeyboard(onKey, (e) => (/^\d$/.test(e.key) ? e.key : null));

  return (
    <GameFrame
      game="hit_and_blow"
      puzzle={puzzle}
      status={status}
      tries={history.length}
      maxGuesses={HIT_AND_BLOW.maxGuesses}
      resultLine={status === "won" ? `Cracked in ${history.length}/${HIT_AND_BLOW.maxGuesses}.` : `The code was ${secret}.`}
      grid={shareSummary(history)}
      guesses={guessList}
      toast={toast}
    >
      <div className="w-full max-w-xs space-y-1.5">
        {history.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-[10px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-4 py-2"
          >
            <span className="font-mono text-lg tracking-[0.3em]">{r.guess}</span>
            <span className="inline-flex gap-1.5" aria-label={`${r.hits} hits, ${r.blows} blows`}>
              <span className="pn-chip px-2 py-0 font-mono text-[11px]">
                <span className="size-2 rounded-full bg-[#4AB765]" aria-hidden />
                {r.hits} hit
              </span>
              <span className="pn-chip px-2 py-0 font-mono text-[11px]">
                <span className="size-2 rounded-full bg-[#FFCC1C]" aria-hidden />
                {r.blows} blow
              </span>
            </span>
          </div>
        ))}

        {status === "playing" && (
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {Array.from({ length: HIT_AND_BLOW.length }).map((_, c) => (
              <Tile key={c} char={current[c] ?? ""} />
            ))}
          </div>
        )}
      </div>

      {status === "playing" && (
        <>
          <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
            Guess {history.length + 1} of {HIT_AND_BLOW.maxGuesses}
          </p>
          <Keyboard rows={HB_ROWS} keyStates={{}} onKey={onKey} />
        </>
      )}
    </GameFrame>
  );
}

/** Mounts the board only on the client, once today's puzzle number is known. */
export function GameClient({ game }: { game: GameKey }) {
  const puzzle = useTodayPuzzle(game);
  if (puzzle === null) {
    return <div className="min-h-[520px]" aria-busy="true" />;
  }
  return game === "hit_and_blow" ? (
    <HitAndBlowBoard puzzle={puzzle} />
  ) : (
    <TileBoard cfg={TILE_GAMES[game]} puzzle={puzzle} />
  );
}
