const C = 299_792_458;            // m/s
const MU0 = 1.25663706212e-6;     // H/m
export const ETA0 = MU0 * C;      // ohms
const P11 = 1.8411837813;         // TE11

/** Cutoff frequency (Hz), a = radius in m */
export const fcTE11 = (a: number) => (P11 * C) / (2 * Math.PI * a);

// valid for f > fc
const factor = (f: number, a: number) => Math.sqrt(1 - (fcTE11(a) / f) ** 2);

export const betaTE11 = (f: number, a: number) =>
  ((2 * Math.PI * f) / C) * factor(f, a);

export const zTE11 = (f: number, a: number) => ETA0 / factor(f, a);