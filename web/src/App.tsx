import { useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";
import { solve, toDb } from "./physics/network";
import { linearTaper } from "./physics/geometry";

export default function App() {
  const [p, setP] = useState({ a1: 10, a2: 11, at: 10.4, L: 15.4, Lt: 30 });
  
  const data = Array.from({ length: 51 }, (_, i) => {
    const f = 9.5 + i * 0.01;
    const run = (profile: { radius: number; length: number }[]) =>
      toDb(solve(profile, p.a1 / 1000, p.a2 / 1000, f * 1e9).s11);
    return {
      f: f.toFixed(2),
      brusque: run([]),
      quart: run([{ radius: p.at / 1000, length: p.L / 1000 }]),
      lineaire: run(linearTaper(p.a1 / 1000, p.a2 / 1000, p.Lt / 1000)),
    };
  });

  const sliders = [
    { key: "a1", label: "Rayon a1 (mm)", min: 9.5, max: 12, step: 0.1 },
    { key: "a2", label: "Rayon a2 (mm)", min: 9.5, max: 12, step: 0.1 },
    { key: "at", label: "Rayon section λ/4 (mm)", min: 9.5, max: 12, step: 0.01 },
    { key: "L", label: "Longueur section (mm)", min: 0, max: 40, step: 0.1 },
    { key: "Lt", label: "Longueur du taper (mm)", min: 0, max: 100, step: 1 },
  ] as const;

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <h1 className="text-3xl font-bold">TransiWave</h1>
      <p className="text-slate-400">Adaptation entre guides circulaires, mode TE11</p>

      <div className="mt-8 max-w-md space-y-4">
        {sliders.map((s) => (
          <label key={s.key} className="block">
            {s.label} : {p[s.key]}
            <input
              type="range" className="w-full"
              min={s.min} max={s.max} step={s.step} value={p[s.key]}
              onChange={(e) => setP({ ...p, [s.key]: Number(e.target.value) })}
            />
          </label>
        ))}
      </div>

      <h2 className="mt-8 text-xl">S11 (dB) en fonction de f (GHz)</h2>
      <LineChart width={700} height={350} data={data}>
        <CartesianGrid stroke="#334155" />
        <XAxis dataKey="f" />
        <YAxis domain={[-80, 0]} />
        <Tooltip contentStyle={{ background: "#0f172a" }} />
        <Legend />
        <Line dataKey="brusque" name="Saut brusque" stroke="#f87171" dot={false} />
        <Line dataKey="quart" name="Quart d'onde" stroke="#38bdf8" dot={false} />
        <Line dataKey="lineaire" name="Taper linéaire" stroke="#4ade80" dot={false} />
      </LineChart>
    </main>
  );
}