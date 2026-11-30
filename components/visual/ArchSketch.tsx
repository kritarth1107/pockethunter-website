"use client";

import { useState } from "react";

const NODES = [
  { id: "fw", x: 40, y: 80, w: 120, h: 64, label: "firmware/" },
  { id: "dev", x: 230, y: 30, w: 120, h: 56, label: "device/" },
  { id: "col", x: 230, y: 130, w: 130, h: 56, label: "collect" },
  { id: "sd", x: 430, y: 80, w: 130, h: 64, label: "microSD" },
  { id: "an", x: 620, y: 80, w: 120, h: 64, label: "analyze" },
];

const LINES: Record<string, string> = {
  fw: "C on ESP-IDF. It speaks PH1 and refuses writes to the front of the card while locked. The PC tools never replace this firmware.",
  dev: "The Go device package opens the text port, sends CHALLENGE, and asks for the seal after the collection is written.",
  col: "The collector copies evidence and writes a SHA-256 for each file. It installs nothing on the machine being examined.",
  sd: "PH-EVIDENCE holds Cases/. Boot mode does not create live/, because the disk was not the running system.",
  an: "The analyzer checks every hash and the device signature, then writes the reports. It does not look up balances.",
};

export function ArchSketch() {
  const [id, setId] = useState("col");
  return (
    <figure>
      <svg viewBox="0 0 780 240" className="h-auto w-full" role="img" aria-label="Software path from firmware to the analyzer">
        <path d="M160 100 H230" stroke="rgba(255,255,255,.25)" fill="none" />
        <path d="M350 58 H430 V112" stroke="rgba(255,255,255,.25)" fill="none" />
        <path d="M360 158 H495 V144" stroke="rgba(255,255,255,.25)" fill="none" />
        <path d="M560 112 H620" stroke="#f5c542" fill="none" strokeWidth="2" />
        <circle r="5" fill="#f5c542" className="packet" style={{ offsetPath: 'path("M 160 100 H 230")' }} />
        <circle r="5" fill="#fafafa" className="packet" style={{ offsetPath: 'path("M 360 158 H 500")', animationDelay: ".4s" }} />
        <circle r="5" fill="#f5c542" className="packet" style={{ offsetPath: 'path("M 560 112 H 620")', animationDelay: ".8s" }} />
        {NODES.map((n) => (
          <g key={n.id} onClick={() => setId(n.id)} className="cursor-pointer">
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10" fill="#18181b" stroke={id === n.id ? "#f5c542" : "#3f3f46"} strokeWidth={id === n.id ? 2 : 1} />
            <text x={n.x + 14} y={n.y + n.h / 2 + 5} fill="#fafafa" fontSize="14" fontFamily="ui-monospace, monospace">{n.label}</text>
          </g>
        ))}
      </svg>
      <figcaption className="figure-cap text-center">{LINES[id]}</figcaption>
    </figure>
  );
}
