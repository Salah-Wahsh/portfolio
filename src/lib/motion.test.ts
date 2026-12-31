import { describe, expect, it } from "vitest";
import { BEFORE_SQUARES, filledSquares } from "./motion";

describe("filledSquares", () => {
  it("starts at the full 6 GB reading and ends at one square", () => {
    expect(filledSquares(0)).toBe(BEFORE_SQUARES);
    expect(filledSquares(1)).toBe(1);
  });

  it("clamps progress reported outside the trigger range", () => {
    expect(filledSquares(-0.4)).toBe(BEFORE_SQUARES);
    expect(filledSquares(2.5)).toBe(1);
  });

  it("falls monotonically and never leaves the drawing empty", () => {
    let previous = BEFORE_SQUARES + 1;
    for (let step = 0; step <= 100; step += 1) {
      const filled = filledSquares(step / 100);
      expect(filled).toBeLessThanOrEqual(previous);
      expect(filled).toBeGreaterThanOrEqual(1);
      previous = filled;
    }
  });

  it("drains about half the squares at the midpoint", () => {
    expect(filledSquares(0.5)).toBe(39);
  });

  it("scales to another total", () => {
    expect(filledSquares(0, 10)).toBe(10);
    expect(filledSquares(0.5, 10)).toBe(6);
    expect(filledSquares(1, 10)).toBe(1);
  });
});
