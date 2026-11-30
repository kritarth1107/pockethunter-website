"use client";

import type { OledState } from "@/components/OledScreen";
import { OledScreen } from "@/components/OledScreen";
import { cn } from "@/lib/utils";

const VB = { w: 760, h: 520 };

export function DeviceFigure({
  active,
  onSelect,
  spread = 0.55,
  screen,
  led = false,
  className,
}: {
  active: string;
  onSelect?: (id: string) => void;
  spread?: number;
  screen: OledState;
  led?: boolean;
  className?: string;
}) {
  const pick = (id: string) => onSelect?.(id);
  const hot = (id: string) => active === id;
  const s = Math.max(0, Math.min(1, spread));
  const oledY = 28 - s * 36;
  const cardY = 118 - s * 46;
  const usbL = 78 - s * 28;
  const usbR = 612 + s * 28;

  return (
    <div className={cn("relative", className)}>
      <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className="device-fig h-auto w-full" role="img" aria-label="Exploded diagram of the PocketHunter collector device">
        <title>PocketHunter collector, exploded</title>
        <rect x="0" y="0" width={VB.w} height={VB.h} fill="transparent" />

        <Hit id="otg" active={hot("otg")} label="High-Speed USB-C, schematic U8" onSelect={pick} x={usbL} y={248} w={78} h={54} />
        <UsbPort x={usbL} y={248} label="U8" sub="HS OTG" hot={hot("otg")} />

        <Hit id="prog" active={hot("prog")} label="Programming USB-C, schematic U5" onSelect={pick} x={usbR} y={248} w={78} h={54} />
        <UsbPort x={usbR} y={248} label="U5" sub="PROG" hot={hot("prog")} />

        <g className="explode" style={{ transform: `translate(0px, ${cardY - 150}px)` }}>
          <Hit id="sd" active={hot("sd")} label="microSD card" onSelect={pick} x={470} y={150} w={132} h={86} />
          <rect x="470" y="150" width="132" height="86" rx="8" fill="#18181b" stroke={hot("sd") ? "#f5c542" : "#52525b"} strokeWidth={hot("sd") ? 2 : 1} />
          <rect x="478" y="158" width="28" height="22" rx="2" fill="#09090b" stroke="#3f3f46" />
          <text x="516" y="188" fill="#e4e4e7" fontSize="12" fontFamily="ui-monospace, monospace">microSD</text>
          <text x="516" y="206" fill="#71717a" fontSize="10" fontFamily="ui-monospace, monospace">one USB disk</text>
        </g>

        <g>
          <rect x="168" y="210" width="424" height="230" rx="16" fill="#101012" stroke={hot("esp") || hot("flash") ? "#f5c542" : "#3f3f46"} />
          {[184, 568].flatMap((x) => [226, 416].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="none" stroke="#3f3f46" />
          )))}
          <rect x="330" y="210" width="86" height="14" rx="2" fill="#09090b" stroke="#3f3f46" />
          <text x="186" y="236" fill="#71717a" fontSize="11" fontFamily="ui-monospace, monospace">FireBeetle 2 ESP32-P4 · DFR1172</text>

          <Hit id="esp" active={hot("esp")} label="ESP32-P4" onSelect={pick} x={250} y={268} w={150} h={96} />
          <rect x="250" y="268" width="150" height="96" rx="6" fill="#18181b" stroke={hot("esp") ? "#f5c542" : "#52525b"} strokeWidth={hot("esp") ? 2 : 1} />
          <text x="268" y="312" fill="#fafafa" fontSize="14" fontFamily="ui-sans-serif, system-ui">ESP32-P4</text>
          <text x="268" y="332" fill="#71717a" fontSize="11" fontFamily="ui-monospace, monospace">signing key</text>

          <Hit id="flash" active={hot("flash")} label="W25Q128JV flash" onSelect={pick} x={430} y={286} w={110} h={64} />
          <rect x="430" y="286" width="110" height="64" rx="4" fill="#18181b" stroke={hot("flash") ? "#f5c542" : "#52525b"} strokeWidth={hot("flash") ? 2 : 1} />
          <text x="444" y="314" fill="#e4e4e7" fontSize="12" fontFamily="ui-monospace, monospace">W25Q128JV</text>
          <text x="444" y="332" fill="#71717a" fontSize="10" fontFamily="ui-monospace, monospace">16 MB SPI</text>

          <Hit id="led" active={hot("led")} label="User LED GPIO3" onSelect={pick} x={196} y={360} w={70} h={48} />
          <circle cx="214" cy="384" r="7" fill={led ? "#4ade80" : "#14532d"} stroke={hot("led") ? "#f5c542" : "#3f3f46"} />
          <text x="230" y="388" fill="#a1a1aa" fontSize="11" fontFamily="ui-monospace, monospace">LED</text>

          <Hit id="boot" active={hot("boot")} label="BOOT button GPIO35" onSelect={pick} x={300} y={360} w={90} h={48} />
          <circle cx="328" cy="384" r="10" fill="#09090b" stroke={hot("boot") ? "#f5c542" : "#a1a1aa"} strokeWidth={hot("boot") ? 2 : 1} />
          <text x="346" y="388" fill="#a1a1aa" fontSize="11" fontFamily="ui-monospace, monospace">BOOT</text>

          <Hit id="tf" active={hot("tf")} label="TF slot, SDMMC slot 0" onSelect={pick} x={470} y={214} w={100} h={36} />
          <Hit id="pwr" active={hot("pwr")} label="Card power switch GPIO45" onSelect={pick} x={500} y={360} w={70} h={48} />
          <text x="500" y="388" fill={hot("pwr") || hot("tf") ? "#f5c542" : "#71717a"} fontSize="11" fontFamily="ui-monospace, monospace">TF · GPIO45</text>
        </g>

        <g className="explode" style={{ transform: `translate(0px, ${oledY - 36}px)` }}>
          <Hit id="oled" active={hot("oled")} label="SSD1306 OLED" onSelect={pick} x={250} y={36} w={250} h={118} />
          <rect x="250" y="36" width="250" height="118" rx="10" fill="#18181b" stroke={hot("oled") || hot("i2c") ? "#f5c542" : "#52525b"} strokeWidth={hot("oled") ? 2 : 1} />
          <rect x="266" y="50" width="218" height="78" rx="3" fill="#050805" stroke="#27272a" />
          <text x="250" y="28" fill="#71717a" fontSize="11" fontFamily="ui-monospace, monospace">SSD1306 · 128×64 · I2C</text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={330 + i * 16} y={146} width="6" height={18 + s * 22} fill={hot("i2c") ? "#f5c542" : "#3f3f46"} />
          ))}
        </g>

        <Hit id="i2c" active={hot("i2c")} label="I2C SDA GPIO7 and SCL GPIO8" onSelect={pick} x={320} y={150} w={90} h={40} />
      </svg>
      <div
        className="pointer-events-none absolute overflow-hidden rounded-[2px]"
        style={{
          left: `${(266 / VB.w) * 100}%`,
          top: `${((50 + (oledY - 36)) / VB.h) * 100}%`,
          width: `${(218 / VB.w) * 100}%`,
          height: `${(78 / VB.h) * 100}%`,
        }}
      >
        <OledScreen state={screen} bare />
      </div>
    </div>
  );
}

function UsbPort({ x, y, label, sub, hot }: { x: number; y: number; label: string; sub: string; hot: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="78" height="54" rx="10" fill="#18181b" stroke={hot ? "#f5c542" : "#52525b"} strokeWidth={hot ? 2 : 1} />
      <rect x={x + 22} y={y + 16} width="34" height="14" rx="7" fill="none" stroke="#a1a1aa" />
      <text x={x + 18} y={y + 46} fill="#e4e4e7" fontSize="10" fontFamily="ui-monospace, monospace">{label} {sub}</text>
    </g>
  );
}

function Hit({
  id,
  x,
  y,
  w,
  h,
  label,
  active,
  onSelect,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      fill="transparent"
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={active}
      className="cursor-pointer"
      style={{ pointerEvents: "all" }}
      onClick={() => onSelect(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(id);
        }
      }}
    />
  );
}
