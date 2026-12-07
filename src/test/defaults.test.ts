import { describe, expect, it } from "vitest";

import { CUSTOM_DEFAULT, DEFAULT_TARGET_CYCLES, OPENING_SELECTION } from "@/routes/index";

// The user's stated starting point for the Custom timing and the cycle target.
describe("Custom timing defaults", () => {
  it("starts Custom at inhale 4, no pause, exhale 6, no pause", () => {
    expect(CUSTOM_DEFAULT).toEqual({ inhale: 4, hold1: 0, exhale: 6, hold2: 0 });
  });

  it("targets 18 cycles", () => {
    expect(DEFAULT_TARGET_CYCLES).toBe(18);
  });

  it("opens on the Custom pattern", () => {
    expect(OPENING_SELECTION).toBe("Custom");
  });
});
