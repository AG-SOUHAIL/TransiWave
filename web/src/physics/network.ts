import { betaTE11, zTE11 } from "./modes";

/** radius and length in metres */
export type Section = { radius: number; length: number };

export function solve(profile: Section[], a1: number, a2: number, f: number) {
  // Lossless ABCD matrix: [[a, jb], [jc, d]]
  let [a, b, c, d] = [1, 0, 0, 1];
  for (const s of profile) {
    const z = zTE11(f, s.radius);
    const t = betaTE11(f, s.radius) * s.length;
    const [cos, sin] = [Math.cos(t), Math.sin(t)];
    [a, b, c, d] = [
      a * cos - (b * sin) / z,
      a * z * sin + b * cos,
      c * cos + (d * sin) / z,
      d * cos - c * z * sin,
    ];
  }
  const z1 = zTE11(f, a1);
  const z2 = zTE11(f, a2);
  const den = Math.hypot(a * z2 + d * z1, b + c * z1 * z2);
  return {
    s11: Math.hypot(a * z2 - d * z1, b - c * z1 * z2) / den,
    s21: (2 * Math.sqrt(z1 * z2)) / den,
  };
}

export const toDb = (x: number) => Math.max(20 * Math.log10(x), -80);