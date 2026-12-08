import { describe, expect, it } from "vitest";
import { computeStats } from "./stats";

describe("computeStats", () => {
  it("is empty with no results", () => {
    expect(computeStats({}, 10)).toEqual({ played: 0, won: 0, winRate: 0, currentStreak: 0, maxStreak: 0 });
  });

  it("keeps yesterday's streak alive while today is unplayed", () => {
    expect(computeStats({ 7: "won", 8: "won", 9: "won", 10: "playing" }, 10).currentStreak).toBe(3);
  });

  it("a loss today resets the current streak but not the best", () => {
    const s = computeStats({ 7: "won", 8: "won", 9: "won", 10: "lost" }, 10);
    expect(s.currentStreak).toBe(0);
    expect(s.maxStreak).toBe(3);
    expect(s).toMatchObject({ played: 4, won: 3, winRate: 75 });
  });

  it("a skipped day breaks the streak", () => {
    expect(computeStats({ 5: "won", 6: "won", 8: "won", 9: "won", 10: "won" }, 10)).toMatchObject({
      currentStreak: 3,
      maxStreak: 3,
    });
  });
});
