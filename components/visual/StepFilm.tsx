"use client";

import { useState } from "react";

const STEPS = [
  { id: "boot", title: "Boot the PC", line: "Plug straight in, not through a hub, and choose the device in the boot menu. When the screen says DONE, remove it. The PC switches itself off. Secure Boot stays on.", scene: 0 },
  { id: "live", title: "Live, already unlocked", line: "The PC is already running. On Windows, open PH-SYSTEM and double-click START-HERE.exe. On Linux, one command runs the same launcher. This path can see programs, connections and volumes that are already open.", scene: 1 },
  { id: "stick", title: "Boot stick", line: "A stick of 2 GB or more can boot the same system. Copy the licence onto PH-SYSTEM. Collections land in Cases/ on PH-EVIDENCE, and they are not device-signed.", scene: 2 },
  { id: "pen", title: "Pen drive", line: "Format exFAT and unzip the package to the root. Double-click Collect.exe. Remove the drive only when the green COLLECTION COMPLETE line appears.", scene: 3 },
  { id: "phone", title: "Android", line: "ADB over USB, with developer options and USB debugging on. No app is installed. App-private data is not collected. This path was tested against a simulated phone.", scene: 4 },
  { id: "report", title: "Analyze later", line: "On the investigator’s PC, not the suspect’s. The analyzer checks hashes and the signature, then writes the reports. Reading text out of photos needs Tesseract.", scene: 5 },
];

export function StepFilm() {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  return (
    <figure>
      <svg viewBox="0 0 720 300" className="h-auto w-full" role="img" aria-label={step.title}>
        <rect width="720" height="300" rx="16" fill="#101012" />
        {step.scene === 0 ? <BootArt /> : null}
        {step.scene === 1 ? <LiveArt /> : null}
        {step.scene === 2 ? <StickArt /> : null}
        {step.scene === 3 ? <PenArt /> : null}
        {step.scene === 4 ? <PhoneArt /> : null}
        {step.scene === 5 ? <ReportArt /> : null}
      </svg>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" className="h-9 rounded-lg border border-white/15 px-3 text-sm" onClick={() => setI((n) => (n + STEPS.length - 1) % STEPS.length)} aria-label="Previous step">Prev</button>
        <figcaption className="text-center text-sm text-zinc-300">
          <span className="font-medium text-white">{step.title}. </span>
          {step.line}
        </figcaption>
        <button type="button" className="h-9 rounded-lg bg-white px-3 text-sm font-medium text-zinc-950" onClick={() => setI((n) => (n + 1) % STEPS.length)} aria-label="Next step">Next</button>
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {STEPS.map((s, idx) => (
          <button key={s.id} type="button" aria-label={s.title} aria-pressed={idx === i} onClick={() => setI(idx)} className={`h-1.5 w-8 rounded-full ${idx === i ? "bg-white" : "bg-white/20"}`} />
        ))}
      </div>
    </figure>
  );
}

function BootArt() {
  return (
    <g>
      <rect x="80" y="50" width="220" height="140" rx="10" fill="#18181b" stroke="#fafafa" />
      <text x="110" y="120" fill="#f5c542" fontSize="18" fontFamily="ui-monospace, monospace">USB boot</text>
      <rect x="420" y="70" width="180" height="110" rx="8" fill="#14160f" stroke="#f5c542" />
      <rect x="450" y="100" width="90" height="40" fill="#050805" />
      <text x="462" y="126" fill="#d7f5c4" fontSize="14" fontFamily="ui-monospace, monospace">DONE</text>
      <path d="M300 120 H410" stroke="#f5c542" strokeWidth="3" />
    </g>
  );
}
function LiveArt() {
  return (
    <g>
      <rect x="160" y="60" width="400" height="170" rx="12" fill="#18181b" stroke="#e4e4e7" />
      <rect x="190" y="100" width="140" height="90" rx="6" fill="#09090b" stroke="#fafafa" />
      <text x="214" y="150" fill="#fafafa" fontSize="14" fontFamily="ui-monospace, monospace">START-HERE</text>
      <circle cx="470" cy="145" r="28" fill="none" stroke="#f5c542" strokeWidth="3" />
    </g>
  );
}
function StickArt() {
  return (
    <g>
      <rect x="120" y="90" width="70" height="120" rx="8" fill="#27272a" stroke="#a1a1aa" />
      <rect x="138" y="104" width="34" height="16" fill="#09090b" />
      <path d="M210 140 H470" stroke="#f5c542" strokeWidth="3" className="wave-move" strokeDasharray="8 6" />
      <rect x="480" y="90" width="120" height="100" rx="8" fill="#18181b" stroke="#3f3f46" />
    </g>
  );
}
function PenArt() {
  return (
    <g>
      <rect x="200" y="70" width="320" height="150" rx="12" fill="#18181b" stroke="#fafafa" />
      <text x="250" y="155" fill="#f5c542" fontSize="22" fontFamily="ui-monospace, monospace">Collect.exe</text>
    </g>
  );
}
function PhoneArt() {
  return (
    <g>
      <rect x="140" y="40" width="110" height="210" rx="16" fill="#18181b" stroke="#fafafa" />
      <rect x="156" y="64" width="78" height="150" rx="4" fill="#09090b" />
      <path d="M260 140 H460" stroke="#f5c542" strokeWidth="3" />
      <rect x="470" y="90" width="140" height="100" rx="8" fill="#14160f" stroke="#3f3f46" />
    </g>
  );
}
function ReportArt() {
  return (
    <g>
      <rect x="120" y="50" width="140" height="180" rx="6" fill="#fafafa" />
      <rect x="290" y="50" width="140" height="180" rx="6" fill="#e4e4e7" />
      <rect x="460" y="50" width="140" height="180" rx="6" fill="#f5c542" />
    </g>
  );
}
