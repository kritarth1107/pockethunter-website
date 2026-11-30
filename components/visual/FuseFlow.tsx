"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const STEPS = [
  { id: "sb", title: "Secure Boot v2", line: "RSA-3072 on a release image. The chip will only boot firmware signed with that key, so a swapped image does not start." },
  { id: "fe", title: "Flash encryption", line: "XTS-AES-128. The key is born on the chip. Pulling the W25Q128JV off the board does not yield a plaintext image." },
  { id: "key", title: "eFuse ECDSA", line: "P-256, and only on chip revision v3.0 or later. Software cannot read the key back. v1.x boards can only use a development key." },
  { id: "mark", title: "PHC1 marker", line: "Written into eFuse BLOCK3 when that block is blank, so a release image can be recognised. First boot of a release image burns these fuses. They cannot be cleared." },
];

export function FuseFlow() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setStep((n) => (n + 1) % STEPS.length), 1600);
    return () => window.clearInterval(t);
  }, [reduce]);
  return (
    <figure>
      <svg viewBox="0 0 760 280" className="h-auto w-full" role="img" aria-label="Release lock-down lighting the chip in order">
        <rect x="270" y="40" width="220" height="180" rx="16" fill="#141416" stroke="#f5c542" />
        <text x="318" y="90" fill="#fafafa" fontSize="18" fontFamily="ui-sans-serif, system-ui">ESP32-P4</text>
        {STEPS.map((s, i) => {
          const on = i <= step;
          const x = 300 + (i % 2) * 90;
          const y = 120 + Math.floor(i / 2) * 48;
          return <circle key={s.id} cx={x} cy={y} r="14" fill={on ? "#f5c542" : "#27272a"} stroke={i === step ? "#fafafa" : "transparent"} strokeWidth="2" />;
        })}
        <path d="M80 140 H250" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
        <circle r="6" fill="#fafafa" className="packet" style={{ offsetPath: 'path("M 80 140 H 250")' }} />
        <rect x="40" y="110" width="50" height="60" rx="6" fill="#18181b" stroke="#3f3f46" />
      </svg>
      <figcaption className="figure-cap text-center">
        {STEPS[step].title}. {STEPS[step].line} Needs chip revision v3.0 or later. First boot of a release image burns fuses.
      </figcaption>
      <div className="mt-2 flex justify-center gap-2">
        {STEPS.map((s, i) => (
          <button key={s.id} type="button" aria-label={s.title} aria-pressed={i === step} onClick={() => setStep(i)} className={`h-2.5 w-8 rounded-full ${i === step ? "bg-[#f5c542]" : "bg-white/20"}`} />
        ))}
      </div>
    </figure>
  );
}
