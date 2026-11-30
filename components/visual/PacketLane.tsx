"use client";

type Lane = { id: string; from: string; to: string; color: string; y: number; what: string };

const USB: Lane[] = [
  { id: "cdc", from: "PC", to: "CDC-ACM", color: "#f5c542", y: 70, what: "PH1 lines" },
  { id: "msc", from: "PC", to: "one LUN", color: "#e4e4e7", y: 150, what: "disk sectors" },
];

export function UsbPackets() {
  return (
    <figure>
      <svg viewBox="0 0 760 230" className="h-auto w-full" role="img" aria-label="Packets on the High-Speed USB port: PH1 text on CDC-ACM, disk sectors on one LUN">
        <Board x={36} y={48} label="Suspect PC" />
        <Board x={560} y={28} label="CDC-ACM" />
        <Board x={560} y={118} label="MSC · 1 LUN" />
        {USB.map((lane) => (
          <g key={lane.id}>
            <path d={`M150 ${lane.y} H540`} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
            {[0, 1, 2].map((i) => (
              <circle key={i} r="5" fill={lane.color} className="packet" style={{ offsetPath: `path("M 150 ${lane.y} H 540")`, animationDelay: `${i * 0.7}s` }} />
            ))}
          </g>
        ))}
        <path d="M640 70 C 700 70, 700 150, 640 150" fill="none" stroke="rgba(245,197,66,.45)" strokeWidth="1.5" />
        <text x="300" y="58" fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">HELLO · SHOW · SEAL · DONE</text>
        <text x="300" y="138" fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">sectors → microSD</text>
      </svg>
      <figcaption className="figure-cap">U8 enumerates as CDC-ACM text plus one mass-storage disk. The text port carries PH1. The disk is the card. One LUN, because a two-LUN device would not boot under EDK2/OVMF in testing.</figcaption>
    </figure>
  );
}

export function SdPackets() {
  return (
    <figure>
      <svg viewBox="0 0 760 180" className="h-auto w-full" role="img" aria-label="Copied files moving onto the microSD evidence region">
        <rect x="40" y="40" width="120" height="90" rx="8" fill="#18181b" stroke="#3f3f46" />
        <text x="62" y="92" fill="#fafafa" fontSize="14" fontFamily="ui-sans-serif, system-ui">Files</text>
        <rect x="520" y="28" width="180" height="114" rx="8" fill="#14160f" stroke="#f5c542" />
        <rect x="540" y="48" width="140" height="18" rx="2" fill="#27272a" />
        <rect x="540" y="74" width="140" height="48" rx="2" fill="#f5c542" opacity="0.85" />
        <text x="556" y="104" fill="#09090b" fontSize="13" fontFamily="ui-monospace, monospace">PH-EVIDENCE</text>
        <path d="M170 85 H500" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} width="16" height="20" rx="2" fill="#fafafa" className="packet" style={{ offsetPath: 'path("M 180 75 H 500")', animationDelay: `${i * 0.45}s` }} />
        ))}
      </svg>
      <figcaption className="figure-cap">Copies that stay inside PH-EVIDENCE are allowed. Writes that touch the MBR, the gap, or PH-SYSTEM are refused with DATA PROTECT while the card is locked. The disk itself is still reported writable.</figcaption>
    </figure>
  );
}

function Board({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width="120" height="64" rx="10" fill="#18181b" stroke="#3f3f46" />
      <text x={x + 14} y={y + 38} fill="#fafafa" fontSize="13" fontFamily="ui-sans-serif, system-ui">{label}</text>
    </g>
  );
}
