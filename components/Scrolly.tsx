"use client";

import { useEffect, useRef, useState } from "react";
import { DeviceFigure } from "@/components/DeviceFigure";
import type { OledState } from "@/components/OledScreen";

export type StoryStep = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  part: string;
  screen: OledState;
  led?: boolean;
  spread?: number;
};

export function Scrolly({ steps, label }: { steps: StoryStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const nodes = refs.current.filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        const index = Number((hit.target as HTMLElement).dataset.index);
        if (!Number.isNaN(index)) setActive(index);
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [steps.length]);

  const step = steps[active] ?? steps[0];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="scrolly-sticky lg:sticky lg:top-20">
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-2" aria-live="polite">
          <DeviceFigure
            active={step.part}
            spread={step.spread ?? 0.62}
            screen={step.screen}
            led={step.led}
          />
          <p className="px-3 pb-2 font-mono text-[11px] text-zinc-500">
            {label} · step {active + 1} of {steps.length} · {step.kicker}
          </p>
        </div>
      </div>
      <div>
        {steps.map((item, i) => (
          <article
            key={item.id}
            data-index={i}
            ref={(node) => {
              refs.current[i] = node;
            }}
            className="border-b border-white/10 py-10 last:border-b-0 lg:min-h-[68vh]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              {String(i + 1).padStart(2, "0")} · {item.kicker}
            </p>
            <h3 className="mt-2 text-2xl">{item.title}</h3>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-zinc-400">{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
