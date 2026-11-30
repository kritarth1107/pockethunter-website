"use client";

import { useState } from "react";
import { DeviceFigure } from "@/components/DeviceFigure";
import { BorderBeam } from "@/components/ui/border-beam";
import { HW_PARTS } from "@/lib/hardware";

export function HomeHeroVisual() {
  const [id, setId] = useState("oled");
  const part = HW_PARTS.find((p) => p.id === id) ?? HW_PARTS[0];
  return (
    <div className="relative min-w-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
      <BorderBeam />
      <DeviceFigure
        active={id}
        onSelect={setId}
        spread={0.72}
        led={id === "led"}
        screen={{ kind: "boot", id: "3F9A0C11D2E4B758", status: "Ready" }}
      />
      <p className="border-t border-white/10 px-3 py-2 font-mono text-[11px] text-zinc-400">
        {part.name} · {part.short}
      </p>
    </div>
  );
}
