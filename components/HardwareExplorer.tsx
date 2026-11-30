"use client";

import { useState } from "react";
import { DeviceFigure } from "@/components/DeviceFigure";
import type { OledState } from "@/components/OledScreen";
import { HW_PARTS } from "@/lib/hardware";

const SAMPLE: OledState = { kind: "boot", id: "3F9A0C11D2E4B758", status: "Ready" };

export function HardwareExplorer() {
  const [id, setId] = useState("esp");
  const [spread, setSpread] = useState(0.62);
  const part = HW_PARTS.find((p) => p.id === id) ?? HW_PARTS[0];

  return (
    <div className="explorer">
      <div>
        <div className="spread">
          <label htmlFor="spread">Pull apart</label>
          <input
            id="spread"
            type="range"
            min={0}
            max={100}
            value={Math.round(spread * 100)}
            onChange={(e) => setSpread(Number(e.target.value) / 100)}
          />
        </div>
        <div className="rounded-xl border border-white/10">
          <DeviceFigure active={id} onSelect={setId} spread={spread} screen={SAMPLE} led={id === "led"} />
        </div>
        <p className="figure-cap">
          Parts the firmware uses. Not a mechanical drawing and not to scale. The schematic names the USB-C
          sockets U5 and U8; which one is silk-screened “HIGH-SPEED USB OTG” is unverified. The ID on the screen
          is the example from the protocol document.
        </p>
        <div className="part-list" role="list">
          {HW_PARTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => setId(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <article className="plate" aria-live="polite">
        <p className="kicker">{part.short}</p>
        <h3>{part.name}</h3>
        <dl className="facts">
          {part.facts.filter((f) => f.k !== "Source").map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <details className="seo">
          <summary>What this part does</summary>
          <p className="muted">{part.body}</p>
          <p className="faint">Source: {part.facts.find((f) => f.k === "Source")?.v}</p>
        </details>
      </article>
    </div>
  );
}
