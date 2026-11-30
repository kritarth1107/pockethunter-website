"use client";

import { useState } from "react";

const GROUPS = [
  {
    id: "i2c",
    label: "I2C",
    color: "#fb7185",
    note: "SDA is GPIO7 and SCL is GPIO8, with 2.2 kΩ pull-ups, 400 kHz, address 0x3C. Some modules answer at 0x3D. A missing panel is not a failure: the collector still runs.",
  },
  {
    id: "sd",
    label: "SDMMC",
    color: "#f5c542",
    note: "Slot 0, 4-bit: CLK 43, CMD 44, D0–D3 on GPIO39–42, card power on GPIO45 through an AO3401. 40 MHz is the Kconfig setting. The “25 MB/s” line is that setting’s help text, not a measured speed.",
  },
  {
    id: "usb",
    label: "USB",
    color: "#e4e4e7",
    note: "U8 is USB0 pins 49 and 50, the High-Speed port the collector uses. U5 is GPIO25 and GPIO24, for logs and flashing. Which socket is silk-screened HIGH-SPEED USB OTG is unverified.",
  },
];

export function PulseSchematic() {
  const [group, setGroup] = useState("i2c");
  const hot = (id: string) => group === id;
  const stroke = (id: string, color: string) => (hot(id) ? color : "rgba(255,255,255,.2)");
  return (
    <figure>
      <svg viewBox="0 0 880 420" className="h-auto w-full rounded-xl border border-white/10 bg-zinc-950" role="img" aria-label="Signals pulsing between the OLED, the ESP32-P4, the TF slot, and both USB sockets">
        <rect x="250" y="70" width="380" height="250" rx="16" fill="#101012" stroke="#3f3f46" />
        <rect x="360" y="140" width="160" height="110" rx="8" fill="#18181b" stroke="#f5c542" />
        <text x="392" y="202" fill="#fafafa" fontSize="16" fontFamily="ui-sans-serif, system-ui">ESP32-P4</text>
        <Mod x={24} y={90} w={150} h={90} title="SSD1306" lines={["SDA 7", "SCL 8"]} />
        <Mod x={700} y={80} w={150} h={160} title="TF slot" lines={["CLK 43", "CMD 44", "D0–D3", "PWR 45"]} />
        <Mod x={250} y={340} w={150} h={58} title="U8 HS OTG" lines={["pins 49 / 50"]} />
        <Mod x={500} y={340} w={170} h={58} title="U5 program" lines={["GPIO 25 / 24"]} />
        <Wire d="M174 120 H250" color={stroke("i2c", "#fb7185")} on={hot("i2c")} onPick={() => setGroup("i2c")} />
        <Wire d="M174 146 H250" color={stroke("i2c", "#fb7185")} on={hot("i2c")} onPick={() => setGroup("i2c")} />
        <Wire d="M630 110 H700" color={stroke("sd", "#f5c542")} on={hot("sd")} onPick={() => setGroup("sd")} />
        <Wire d="M630 136 H700" color={stroke("sd", "#f5c542")} on={hot("sd")} onPick={() => setGroup("sd")} />
        <Wire d="M630 162 H700" color={stroke("sd", "#f5c542")} on={hot("sd")} onPick={() => setGroup("sd")} />
        <Wire d="M630 188 H700" color={stroke("sd", "#f5c542")} on={hot("sd")} onPick={() => setGroup("sd")} />
        <Wire d="M440 320 V340" color={stroke("usb", "#e4e4e7")} on={hot("usb")} onPick={() => setGroup("usb")} />
        <Wire d="M580 320 V340" color={stroke("usb", "#a1a1aa")} on={hot("usb")} onPick={() => setGroup("usb")} />
      </svg>
      <div className="mt-3 flex justify-center gap-2">
        {GROUPS.map((g) => (
          <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)} className="h-8 rounded-full border border-white/15 px-3 text-xs text-white" style={{ boxShadow: group === g.id ? `inset 0 0 0 1px ${g.color}` : undefined }}>
            {g.label}
          </button>
        ))}
      </div>
      <figcaption className="figure-cap text-center">
        <span className="font-medium text-zinc-200">{GROUPS.find((g) => g.id === group)?.label}. </span>
        {GROUPS.find((g) => g.id === group)?.note}
      </figcaption>
    </figure>
  );
}

function Wire({ d, color, on, onPick }: { d: string; color: string; on: boolean; onPick: () => void }) {
  return (
    <g onClick={onPick} className="cursor-pointer">
      <path d={d} fill="none" stroke={color} strokeWidth={on ? 3 : 1.4} />
      {on ? <circle r="4" fill={color} className="pulse-dot" style={{ offsetPath: `path("${d}")` }} /> : null}
    </g>
  );
}

function Mod({ x, y, w, h, title, lines }: { x: number; y: number; w: number; h: number; title: string; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#18181b" stroke="#52525b" />
      <text x={x + 12} y={y + 22} fill="#fafafa" fontSize="13" fontFamily="ui-monospace, monospace">{title}</text>
      {lines.map((line, i) => (
        <text key={line} x={x + 12} y={y + 42 + i * 16} fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">{line}</text>
      ))}
    </g>
  );
}
