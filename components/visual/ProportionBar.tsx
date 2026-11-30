"use client";

import { useState } from "react";

type Seg = { id: string; label: string; share: number; color: string; note: string };

const FLASH: Seg[] = [
  { id: "boot", label: "Bootloader", share: 65536, color: "#3f3f46", note: "Table starts at 0x10000." },
  { id: "nvs", label: "nvs", share: 0x6000, color: "#52525b", note: "24 KiB. Counter, and the dev key if there is no eFuse key." },
  { id: "ota", label: "otadata", share: 0x2000, color: "#71717a", note: "8 KiB. Chooses ota_0 or ota_1." },
  { id: "keys", label: "nvs_keys", share: 0x1000, color: "#a1a1aa", note: "4 KiB, encrypted." },
  { id: "a0", label: "ota_0", share: 0x300000, color: "#f5c542", note: "3 MB. The documented build used 474,176 bytes of this slot." },
  { id: "a1", label: "ota_1", share: 0x300000, color: "#eab308", note: "3 MB reserved. PH1 has no update command yet." },
  { id: "free", label: "unused", share: 0x1000000 - 65536 - 0x6000 - 0x2000 - 0x1000 - 0x600000, color: "#18181b", note: "The rest of the 16 MB W25Q128JV." },
];

const DISK: Seg[] = [
  { id: "mbr", label: "MBR", share: 1, color: "#3f3f46", note: "Sector 0. Writes refused while locked." },
  { id: "gap", label: "Gap", share: 8, color: "#52525b", note: "Sectors 1–2047. Refused while locked." },
  { id: "sys", label: "PH-SYSTEM", share: 32, color: "#fafafa", note: "Default 4 GiB FAT32. Boot files and START-HERE." },
  { id: "ev", label: "PH-EVIDENCE", share: 220, color: "#f5c542", note: "exFAT. Cases/ is written here. 128 GB in the README is an example." },
];

export function FlashBar() {
  return <Bar segments={FLASH} aria="16 MB SPI flash, proportional" fillId="a0" caption="Gold is the running app slot. The bright sliver inside it is the documented 474,176-byte image, not a measurement from a board." />;
}

export function DiskBar() {
  return <Bar segments={DISK} aria="microSD layout, PH-SYSTEM and PH-EVIDENCE" fillId="ev" caption="The evidence region is where copies land. Widths follow the default 4 GiB system partition against the README’s 128 GB example card." />;
}

function Bar({ segments, aria, fillId, caption }: { segments: Seg[]; aria: string; fillId: string; caption: string }) {
  const [id, setId] = useState(fillId);
  const total = segments.reduce((s, seg) => s + seg.share, 0);
  const active = segments.find((s) => s.id === id) ?? segments[0];
  return (
    <figure>
      <div className="flex h-16 overflow-hidden rounded-xl border border-white/15" role="img" aria-label={aria}>
        {segments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            aria-pressed={seg.id === id}
            onMouseEnter={() => setId(seg.id)}
            onFocus={() => setId(seg.id)}
            onClick={() => setId(seg.id)}
            className="relative h-full min-w-[8px] border-0 border-r border-black/40 text-[10px] font-medium text-zinc-950"
            style={{ flex: seg.share / total, background: seg.color, color: seg.color === "#fafafa" || seg.color === "#f5c542" || seg.color === "#eab308" ? "#09090b" : "#e4e4e7" }}
          >
            <span className="pointer-events-none absolute inset-x-1 top-1 truncate">{seg.label}</span>
            {seg.id === fillId ? <span className="fill-grow pointer-events-none absolute bottom-1 left-1 right-1 h-2 rounded-sm bg-black/50" /> : null}
          </button>
        ))}
      </div>
      <figcaption className="figure-cap">
        <strong className="text-zinc-200">{active.label}. </strong>
        {active.note} {caption}
      </figcaption>
    </figure>
  );
}
