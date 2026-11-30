"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

const LINES = [
  {
    title: "Plug in",
    text: "The device goes straight into a USB port, not a hub. The collector starts from the device, so nothing is installed on the PC being examined.",
  },
  {
    title: "Boot chain",
    text: "Secure Boot stays on: Microsoft-signed shim 15.8, then Canonical-signed GRUB and a signed kernel, then phboot. The PC’s own Windows or Linux does not start, and the disks are opened read-only.",
  },
  {
    title: "Copy and hash",
    text: "Files land on PH-EVIDENCE. Each one gets a SHA-256 in manifest.csv, so a change made later can be seen. File-system journals are not replayed at mount.",
  },
  {
    title: "Seal",
    text: "The chip signs SHA-256 of an ASCII message. The seal field in that message is the hex SHA-256 of the SEAL.sha256 file. The host supplies the time, because the device has no clock.",
  },
  {
    title: "Report",
    text: "A different computer checks the signature and every hash, then writes report.html, report.xlsx and report.pdf. The signature does not prove the suspect PC was honest.",
  },
];

export function Storyboard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const [scene, setScene] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    setScene(Math.min(4, Math.max(0, Math.floor(v * 5))));
  });

  return (
    <div ref={ref} className="story-film">
      {LINES.map((line, i) => (
        <figure key={line.title} className={`story-frame ${i === scene ? "is-on" : ""}`}>
          <Scene n={i} />
          <figcaption className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-zinc-400">
            <span className="font-medium text-zinc-200">{line.title}. </span>
            {line.text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Scene({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 720 320" className="mx-auto h-auto w-full max-w-3xl" role="img" aria-label={LINES[n].title}>
      <rect width="720" height="320" fill="transparent" />
      {n === 0 ? <PlugScene /> : null}
      {n === 1 ? <BootScene /> : null}
      {n === 2 ? <CopyScene /> : null}
      {n === 3 ? <SealScene /> : null}
      {n === 4 ? <ReportScene /> : null}
    </svg>
  );
}

function PlugScene() {
  return (
    <g>
      <Pc x={40} y={70} hot />
      <path d="M250 150 H430" stroke="#f5c542" strokeWidth="4" />
      <circle className="packet" r="6" fill="#f5c542" style={{ offsetPath: 'path("M250 150 H430")' }} />
      <Device x={450} y={90} screen={0} />
    </g>
  );
}

function BootScene() {
  const names = ["shim 15.8", "GRUB", "kernel", "phboot"];
  return (
    <g>
      <rect x="36" y="36" width="360" height="248" rx="14" fill="#18181b" stroke="#fafafa" />
      <rect x="56" y="56" width="320" height="180" rx="6" fill="#09090b" />
      {names.map((name, i) => (
        <g key={name}>
          <rect x={76} y={74 + i * 38} width="280" height="30" rx="6" fill={i === 3 ? "#f5c542" : "#27272a"} />
          <text x="96" y={94 + i * 38} fill={i === 3 ? "#18181b" : "#fafafa"} fontSize="14" fontFamily="ui-monospace, monospace">{name}</text>
        </g>
      ))}
      <Device x={460} y={100} screen={1} />
    </g>
  );
}

function CopyScene() {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="packet" style={{ offsetPath: 'path("M40 150 H470")', animationDelay: `${i * 0.4}s` }}>
          <rect width="54" height="68" rx="4" fill="#fafafa" />
          <rect x="8" y="12" width="38" height="4" fill="#18181b" />
          <rect x="8" y="22" width="30" height="4" fill="#a1a1aa" />
          <rect x="8" y="32" width="34" height="4" fill="#a1a1aa" />
        </g>
      ))}
      <Device x={500} y={90} screen={2} />
    </g>
  );
}

function SealScene() {
  return (
    <g>
      <Device x={70} y={90} screen={3} />
      <path d="M250 160 H400" stroke="#f5c542" strokeWidth="3" strokeDasharray="6 6" />
      <circle cx="500" cy="160" r="72" fill="none" stroke="#f5c542" strokeWidth="6" />
      <path d="M468 162 l22 22 42-48" fill="none" stroke="#f5c542" strokeWidth="8" />
      <text x="500" y="268" textAnchor="middle" fill="#f5c542" fontSize="16" fontFamily="ui-monospace, monospace">ECDSA P-256</text>
    </g>
  );
}

function ReportScene() {
  return (
    <g>
      <Device x={30} y={100} screen={4} />
      {["HTML", "XLSX", "PDF"].map((name, i) => (
        <g key={name}>
          <rect x={250 + i * 130} y={50} width="110" height="150" rx="8" fill={i === 2 ? "#f5c542" : "#fafafa"} />
          <text x={305 + i * 130} y="140" textAnchor="middle" fill="#18181b" fontSize="16" fontFamily="ui-sans-serif, system-ui">{name}</text>
        </g>
      ))}
      <text x="445" y="240" textAnchor="middle" fill="#a1a1aa" fontSize="14" fontFamily="ui-sans-serif, system-ui">REPORT.sha256</text>
    </g>
  );
}

function Pc({ x, y, hot }: { x: number; y: number; hot: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="200" height="130" rx="10" fill="#18181b" stroke={hot ? "#fafafa" : "#3f3f46"} />
      <rect x={x + 16} y={y + 16} width="168" height="86" rx="4" fill="#09090b" />
      <rect x={x + 70} y={y + 130} width="60" height="12" fill="#27272a" />
      <rect x={x + 40} y={y + 142} width="120" height="8" rx="2" fill="#3f3f46" />
    </g>
  );
}

function Device({ x, y, hot = true, screen }: { x: number; y: number; hot?: boolean; screen: number }) {
  const label = screen === 0 ? "Ready" : screen === 2 ? "62%" : screen === 3 ? "Seal" : screen >= 4 ? "DONE" : "Boot";
  return (
    <g>
      <rect x={x} y={y} width="150" height="96" rx="8" fill="#14160f" stroke={hot ? "#f5c542" : "#3f3f46"} />
      <rect x={x + 48} y={y - 28} width="54" height="30" rx="3" fill="#27272a" stroke="#52525b" />
      <rect x={x + 18} y={y + 18} width="84" height="42" rx="3" fill="#050805" stroke="#14532d" />
      <text x={x + 28} y={y + 44} fill="#d7f5c4" fontSize="14" fontFamily="ui-monospace, monospace">{label}</text>
      <rect x={x - 16} y={y + 36} width="16" height="22" rx="3" fill="#e4e4e7" />
    </g>
  );
}

