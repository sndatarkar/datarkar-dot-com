import { describe, expect, it } from "vitest";

import { answerFor } from "./alfazy";
import { secretFor } from "./hit-and-blow";
import { judge } from "./judge";

describe("judge", () => {
  const word = answerFor(100);
  const code = secretFor(100);
  const wrongCode = code === "1234" ? "1235" : "1234";

  it("wins only when the last guess is the answer", () => {
    expect(judge("alfazy", 100, [word])).toBe("won");
    expect(judge("hit_and_blow", 100, [wrongCode, code])).toBe("won");
  });
  it("loses only after every try is used", () => {
    expect(judge("hit_and_blow", 100, Array(9).fill(wrongCode))).toBe("lost");
    expect(judge("hit_and_blow", 100, [wrongCode])).toBeNull();
  });
  it("rejects forged boards", () => {
    expect(judge("alfazy", 100, [])).toBeNull();
    expect(judge("alfazy", 100, ["zzzzz"])).toBeNull(); // not a word
    expect(judge("alfazy", 100, [word, word])).toBeNull(); // play after the win
    expect(judge("hit_and_blow", 100, Array(10).fill(wrongCode))).toBeNull(); // too many tries
  });
});
