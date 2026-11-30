"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { OledScreen, type OledState } from "@/components/OledScreen";

const ID = "3F9A0C11D2E4B758";

const STATES: { id: string; state: OledState; note: string }[] = [
  { id: "ready", state: { kind: "boot", id: ID, status: "Ready" }, note: "Boot face: the device ID and Ready. 3F9A0C11D2E4B758 is the example in DEVICE-PROTOCOL.md, not a unit shipped from this tree." },
  { id: "nosd", state: { kind: "boot", id: ID, status: "No SD card" }, note: "No card. There is nowhere to write a case. A missing OLED is not a failure, but a missing card is." },
  { id: "link", state: { kind: "connected" }, note: "A host has configured the USB device. The green LED on GPIO3 lights for the same reason. It is not drawn on this panel." },
  { id: "copy", state: { kind: "progress", pct: 40, text: "Copying wallets" }, note: "SHOW from the collector: a percent and a short line. This frame is the live collector reporting progress." },
  { id: "done", state: { kind: "done", text: "Remove device" }, note: "Live mode’s DONE text is “Remove device”. Boot mode sends “DONE - remove device”, waits eight seconds, then powers the PC off." },
];

export function OledTheater() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % STATES.length), 1800);
    return () => window.clearInterval(t);
  }, [reduce]);
  const current = STATES[i];
  return (
    <figure>
      <div className="mx-auto max-w-md rounded-2xl border border-white/15 bg-zinc-900 p-4 shadow-[0_24px_40px_rgba(0,0,0,.35)]">
        <div className="rounded-md bg-black p-3">
          <OledScreen state={current.state} />
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {STATES.map((s, idx) => (
            <button key={s.id} type="button" aria-pressed={idx === i} onClick={() => setI(idx)} className={`rounded border p-1 ${idx === i ? "border-[#f5c542]" : "border-white/10"}`}>
              <OledScreen bare state={s.state} />
            </button>
          ))}
        </div>
      </div>
      <figcaption className="figure-cap text-center">{current.note} Drawn with the same 128×64 layout as ph_screen.c.</figcaption>
    </figure>
  );
}
