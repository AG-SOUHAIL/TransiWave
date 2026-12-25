import type { Section } from "./network";

/** radii and length in metres */
export function linearTaper(a1: number, a2: number, length: number, n = 100): Section[] {
  return Array.from({ length: n }, (_, i) => ({
    radius: a1 + ((a2 - a1) * (i + 0.5)) / n,
    length: length / n,
  }));
}