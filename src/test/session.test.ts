import { describe, expect, it } from "vitest";
import { cyclesReached, plannedSeconds, UNLIMITED_CYCLES } from "@/lib/session";

describe("Cycle target", () => {
  it("never completes when the target is unlimited", () => {
    expect(cyclesReached(999, UNLIMITED_CYCLES)).toBe(false);
  });
  it("completes only once the set number of cycles is breathed", () => {
    expect(cyclesReached(9, 10)).toBe(false);
    expect(cyclesReached(10, 10)).toBe(true);
    expect(cyclesReached(11, 10)).toBe(true);
  });
  it("plans session length from the cycle length", () => {
    expect(plannedSeconds(10, 16)).toBe(160);
    expect(plannedSeconds(UNLIMITED_CYCLES, 16)).toBe(0);
    expect(plannedSeconds(10, 0)).toBe(0);
  });
});
