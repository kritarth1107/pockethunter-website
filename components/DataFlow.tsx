"use client";

import { useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const NODES = [
  {
    key: "device",
    title: "Device",
    sub: "USB gadget",
    line: "One USB disk and a text port. No extra driver.",
    body: "A DFRobot FireBeetle 2 ESP32-P4 with a microSD card and a small screen. Plugged into the computer being examined, it appears as one USB disk and a text control port. No extra driver on Windows 10, Linux or macOS.",
  },
  {
    key: "collector",
    title: "Collector",
    sub: "On that PC",
    line: "Copies files. Hashes them. Installs nothing.",
    body: "The program that starts from the device. It records the computer, copies cryptocurrency-related files, and writes a SHA-256 hash of each file. It does not analyse them, and it does not install itself.",
  },
  {
    key: "analyzer",
    title: "Analyzer",
    sub: "Investigator's PC",
    line: "Checks the seal, then writes the reports.",
    body: "A separate program. It imports the collection, checks every hash and the device signature, and writes an HTML page, an Excel workbook and a PDF. This is where the reading of the evidence happens.",
  },
];

export function DataFlow() {
  const box = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const refs = [a, b, c];

  return (
    <div>
      <div ref={box} className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
        <AnimatedBeam containerRef={box} fromRef={a} toRef={b} curvature={-36} duration={5} />
        <AnimatedBeam containerRef={box} fromRef={b} toRef={c} curvature={-36} duration={5} delay={0.6} />
        {NODES.map((node, i) => (
          <div key={node.key} ref={refs[i]} className="relative z-[1] min-w-0 rounded-xl border border-white/10 bg-zinc-950 px-4 py-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">0{i + 1}</p>
            <h3 className="mt-1 text-lg">{node.title}</h3>
            <p className="text-sm text-zinc-500">{node.sub}</p>
            <p className="mt-2 text-sm text-zinc-400">{node.line}</p>
          </div>
        ))}
      </div>
      <details className="seo">
        <summary>What each stage does</summary>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {NODES.map((node) => (
            <p key={node.key} className="text-sm leading-relaxed text-zinc-400">
              <strong className="text-zinc-200">{node.title}. </strong>
              {node.body}
            </p>
          ))}
        </div>
      </details>
    </div>
  );
}
