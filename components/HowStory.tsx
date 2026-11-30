"use client";

import { useState } from "react";
import { Scrolly } from "@/components/Scrolly";
import { BOOT_STEPS, LIVE_STEPS } from "@/lib/story";

export function HowStory() {
  const [mode, setMode] = useState<"boot" | "live">("boot");
  const steps = mode === "boot" ? BOOT_STEPS : LIVE_STEPS;
  return (
    <div>
      <div className="seg" role="group" aria-label="Collection mode">
        <button type="button" aria-pressed={mode === "boot"} onClick={() => setMode("boot")}>
          Boot mode
        </button>
        <button type="button" aria-pressed={mode === "live"} onClick={() => setMode("live")}>
          Live mode
        </button>
      </div>
      <Scrolly key={mode} steps={steps} label={mode === "boot" ? "Boot mode" : "Live mode"} />
    </div>
  );
}
