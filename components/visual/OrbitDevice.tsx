"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { OledScreen, type OledState } from "@/components/OledScreen";

const ID = "3F9A0C11D2E4B758";

const PARTS: Record<string, { line: string; screen: OledState }> = {
  board: {
    line: "FireBeetle 2 ESP32-P4, the board this firmware targets. Drag to turn it.",
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  esp: {
    line: "ESP32-P4. A production key can sit in eFuse, readable only by the ECDSA peripheral.",
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  flash: {
    line: "W25Q128JV, 16 MB of SPI flash for the program. Evidence is not stored here.",
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  oled: {
    line: "0.96 inch SSD1306, 128×64, I2C on GPIO7 and GPIO8. A missing panel is not a failure.",
    screen: { kind: "connected" },
  },
  sd: {
    line: "The whole microSD is one USB disk. PH-SYSTEM stays locked. Cases/ goes on PH-EVIDENCE.",
    screen: { kind: "progress", pct: 62, text: "Copying wallets" },
  },
  otg: {
    line: "Schematic U8. USB 2.0 High-Speed: CDC-ACM plus one mass-storage LUN.",
    screen: { kind: "done", text: "Remove device" },
  },
  prog: {
    line: "Schematic U5. Logs, flashing, and espefuse. Not the evidence port.",
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
  led: {
    line: "Green user LED on GPIO3, lit while a host has configured the USB device.",
    screen: { kind: "connected" },
  },
  boot: {
    line: "BOOT on GPIO35. Hold two seconds and the protected sectors lock again.",
    screen: { kind: "boot", id: ID, status: "Ready" },
  },
};

export function OrbitDevice({ initial = "board" }: { initial?: string }) {
  const reduce = useReducedMotion();
  const [part, setPart] = useState(initial);
  const [rx, setRx] = useState(56);
  const [ry, setRy] = useState(-28);
  const drag = useRef<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });
  const spin = useRef(true);

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (spin.current && !drag.current.on) setRy((v) => v + dt * 0.012);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  function down(e: React.PointerEvent) {
    drag.current = { x: e.clientX, y: e.clientY, on: true };
    spin.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function move(e: React.PointerEvent) {
    if (!drag.current.on) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;
    setRy((v) => v + dx * 0.45);
    setRx((v) => Math.max(28, Math.min(74, v - dy * 0.28)));
  }
  function up() {
    drag.current.on = false;
  }

  const info = PARTS[part] ?? PARTS.board;
  const on = (id: string) => part === id;

  return (
    <figure>
      <div
        className="orbit-stage"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div className="orbit-shadow" />
        <div className="orbit-fit">
          <div className="orbit-rig" style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }}>
            <button type="button" className="slab pcb" data-on={on("board")} aria-label="FireBeetle board" onClick={() => setPart("board")} />
            <span className="screw" style={{ left: 40, top: 38 }} />
            <span className="screw" style={{ left: 370, top: 38 }} />
            <span className="screw" style={{ left: 40, top: 204 }} />
            <span className="screw" style={{ left: 370, top: 204 }} />
            <button type="button" className="chip esp" data-on={on("esp")} aria-label="ESP32-P4" onClick={() => setPart("esp")} />
            <button type="button" className="chip flashchip" data-on={on("flash")} aria-label="W25Q128JV flash" onClick={() => setPart("flash")} />
            <button type="button" className="port port-l" data-on={on("otg")} aria-label="High-Speed USB-C U8" onClick={() => setPart("otg")} />
            <button type="button" className="port port-r" data-on={on("prog")} aria-label="Programming USB-C U5" onClick={() => setPart("prog")} />
            <button type="button" className="sdcard" data-on={on("sd")} aria-label="microSD card" onClick={() => setPart("sd")} />
            <button type="button" className="oled-mod" data-on={on("oled")} aria-label="SSD1306 OLED" onClick={() => setPart("oled")}>
              <span className="oled-glass">
                <OledScreen bare state={info.screen} />
              </span>
            </button>
            <button type="button" className="hot led-dot" data-on={on("led")} aria-label="User LED GPIO3" onClick={() => setPart("led")} />
            <button type="button" className="hot boot-dot" data-on={on("boot")} aria-label="BOOT GPIO35" onClick={() => setPart("boot")} />
          </div>
        </div>
      </div>
      <figcaption className="figure-cap mx-auto max-w-xl text-center">{info.line}</figcaption>
    </figure>
  );
}
