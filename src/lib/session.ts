/** Session planning helpers — pure and browser-safe so the rules can be tested without the timer UI. */

/** A target of 0 means the session keeps going until the user finishes it. */
export const UNLIMITED_CYCLES = 0;

/** True once the user has breathed the number of cycles they set. */
export function cyclesReached(cycles: number, target: number) {
  return target > UNLIMITED_CYCLES && cycles >= target;
}

/** Rough session length in seconds for a cycle target; 0 when there is no target. */
export function plannedSeconds(target: number, cycleSeconds: number) {
  if (target <= UNLIMITED_CYCLES || cycleSeconds <= 0) return 0;
  return Math.round(target * cycleSeconds);
}
