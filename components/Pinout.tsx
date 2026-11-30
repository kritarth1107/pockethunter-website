"use client";

import { useState } from "react";
import { PINS } from "@/lib/hardware";

const GROUPS = ["sd", "i2c", "led", "button", "usb"] as const;

export function Pinout() {
  const [id, setId] = useState("g7");
  const pin = PINS.find((p) => p.id === id) ?? PINS[0];
  const hot = (group: string) => pin.group === group;
  const color = (group: string, on: string) => (hot(group) ? on : "rgba(255,255,255,0.22)");

  return (
    <div>
      <svg viewBox="0 0 880 500" className="pin-svg rounded-xl border border-white/10 bg-zinc-950" role="img" aria-label="Wiring from the OLED, TF slot, LED, BOOT and both USB ports to the ESP32-P4">
        <rect x="210" y="36" width="460" height="340" rx="18" fill="#101012" stroke="#3f3f46" />
        <text x="228" y="58" fill="#71717a" fontSize="12" fontFamily="ui-monospace, monospace">FireBeetle 2 · ESP32-P4</text>

        <Wire group="i2c" d="M150 108 H250" color={color("i2c", "#fb7185")} hot={hot("i2c")} onPick={() => setId("g7")} label="SDA GPIO7" />
        <Wire group="i2c" d="M150 132 H250" color={color("i2c", "#fb7185")} hot={hot("i2c")} onPick={() => setId("g8")} label="SCL GPIO8" />
        <Wire group="sd" d="M630 96 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g43")} label="CLK GPIO43" />
        <Wire group="sd" d="M630 120 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g44")} label="CMD GPIO44" />
        <Wire group="sd" d="M630 148 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g39")} label="D0 GPIO39" />
        <Wire group="sd" d="M630 172 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g40")} label="D1 GPIO40" />
        <Wire group="sd" d="M630 196 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g41")} label="D2 GPIO41" />
        <Wire group="sd" d="M630 220 H740" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g42")} label="D3 GPIO42" />
        <Wire group="sd" d="M560 300 H740 V250" color={color("sd", "#f5c542")} hot={hot("sd")} onPick={() => setId("g45")} label="Power GPIO45" />
        <Wire group="led" d="M360 300 V360" color={color("led", "#4ade80")} hot={hot("led")} onPick={() => setId("g3")} label="LED GPIO3" />
        <Wire group="button" d="M500 300 V360" color={color("button", "#e4e4e7")} hot={hot("button")} onPick={() => setId("g35")} label="BOOT GPIO35" />
        <Wire group="usb" d="M320 376 V430" color={color("usb", "#e4e4e7")} hot={hot("usb")} onPick={() => setId("p49")} label="HS USB pins 49/50" />
        <Wire group="usb" d="M560 376 V430" color={color("usb", "#a1a1aa")} hot={hot("usb")} onPick={() => setId("g25")} label="USB-Serial GPIO24/25" />

        <Module x={16} y={78} w={134} h={80} title="SSD1306" lines={["VCC 3V3", "GND", "SDA IO7", "SCL IO8"]} hot={hot("i2c")} onPick={() => setId("g7")} />
        <Module x={740} y={70} w={124} h={190} title="TF slot" lines={["CLK 43", "CMD 44", "D0–D3", "39–42", "PWR 45"]} hot={hot("sd")} onPick={() => setId("g43")} />

        <rect x="330" y="150" width="220" height="150" rx="8" fill="#18181b" stroke={hot("usb") || hot("i2c") || hot("sd") ? "#f5c542" : "#52525b"} />
        <text x="372" y="230" fill="#fafafa" fontSize="16" fontFamily="ui-sans-serif, system-ui">ESP32-P4</text>

        <g onClick={() => setId("g3")} className="cursor-pointer">
          <circle cx="360" cy="372" r="8" fill={hot("led") ? "#4ade80" : "#14532d"} stroke={hot("led") ? "#f5c542" : "#3f3f46"} />
          <text x="374" y="376" fill="#a1a1aa" fontSize="11" fontFamily="ui-monospace, monospace">LED</text>
        </g>
        <g onClick={() => setId("g35")} className="cursor-pointer">
          <circle cx="500" cy="372" r="11" fill="#09090b" stroke={hot("button") ? "#f5c542" : "#a1a1aa"} />
          <text x="518" y="376" fill="#a1a1aa" fontSize="11" fontFamily="ui-monospace, monospace">BOOT</text>
        </g>

        <Module x={250} y={430} w={150} h={52} title="U8 · HS OTG" lines={["Pins 49 / 50"]} hot={pin.id === "p49" || pin.id === "p50"} onPick={() => setId("p49")} />
        <Module x={480} y={430} w={170} h={52} title="U5 · program" lines={["GPIO25 / GPIO24"]} hot={pin.id === "g24" || pin.id === "g25"} onPick={() => setId("g25")} />
      </svg>
      <p className="figure-cap">Click a wire. Slot 0 pins are fixed by the IO_MUX. U5 and U8 are schematic names; which socket is silk-screened HIGH-SPEED USB OTG is unverified.</p>

      <div className="pin-layout" role="list">
        {PINS.map((p) => (
          <button key={p.id} type="button" className="pin" data-group={p.group} aria-pressed={p.id === id} onClick={() => setId(p.id)}>
            <strong>{p.gpio}</strong>
            <small>{p.name}</small>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-zinc-300">
        <span className="font-mono text-xs uppercase tracking-wide text-zinc-500">{pin.gpio}</span> {pin.name}. {pin.detail}
      </p>
      <p className="mt-2 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-zinc-500">
        {GROUPS.map((g) => (
          <span key={g} className={hot(g) ? "text-white" : ""}>
            {g}
          </span>
        ))}
      </p>
    </div>
  );
}

function Wire({
  d,
  color,
  hot,
  onPick,
  label,
}: {
  group: string;
  d: string;
  color: string;
  hot: boolean;
  onPick: () => void;
  label: string;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={hot ? 2.6 : 1.4}
      className={hot ? "wire-hot cursor-pointer" : "cursor-pointer"}
      onClick={onPick}
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPick();
        }
      }}
    />
  );
}

function Module({
  x,
  y,
  w,
  h,
  title,
  lines,
  hot,
  onPick,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: string[];
  hot: boolean;
  onPick: () => void;
}) {
  return (
    <g onClick={onPick} className="cursor-pointer">
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#18181b" stroke={hot ? "#f5c542" : "#52525b"} strokeWidth={hot ? 2 : 1} />
      <text x={x + 10} y={y + 18} fill="#fafafa" fontSize="12" fontFamily="ui-monospace, monospace">{title}</text>
      {lines.map((line, i) => (
        <text key={line} x={x + 10} y={y + 36 + i * 14} fill="#a1a1aa" fontSize="11" fontFamily="ui-monospace, monospace">{line}</text>
      ))}
    </g>
  );
}
