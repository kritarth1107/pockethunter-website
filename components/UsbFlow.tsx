"use client";

import { useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const LANES = [
  { key: "pc", k: "Host", t: "Suspect PC", d: "Sees one disk and a COM port" },
  { key: "cdc", k: "CDC-ACM", t: "PH1 text", d: "HELLO, SHOW, SEAL, DONE" },
  { key: "msc", k: "MSC", t: "One LUN", d: "Whole microSD card" },
  { key: "card", k: "SDMMC", t: "TF slot", d: "4-bit · 40 MHz" },
];

export function UsbFlow() {
  const box = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const d = useRef<HTMLDivElement>(null);
  const refs = [a, b, c, d];

  return (
    <div ref={box} className="relative grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
      <AnimatedBeam containerRef={box} fromRef={a} toRef={b} curvature={-28} duration={4.5} />
      <AnimatedBeam containerRef={box} fromRef={a} toRef={c} curvature={28} duration={4.5} delay={0.4} />
      <AnimatedBeam containerRef={box} fromRef={c} toRef={d} curvature={-20} duration={4.5} delay={0.8} />
      {LANES.map((lane, i) => (
        <div key={lane.key} ref={refs[i]} className="relative z-[1] min-w-0 rounded-xl border border-white/10 bg-zinc-950 px-3 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{lane.k}</p>
          <p className="mt-1 text-sm font-medium text-white">{lane.t}</p>
          <p className="text-xs text-zinc-500">{lane.d}</p>
        </div>
      ))}
    </div>
  );
}
