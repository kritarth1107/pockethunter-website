"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type TermLine = { kind: "in" | "out" | "note"; text: string };

export function Terminal({
  lines,
  title = "PH1",
  className,
  animate = true,
}: {
  lines: TermLine[];
  title?: string;
  className?: string;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce || !animate ? lines.length : 1);

  useEffect(() => {
    if (reduce || !animate) {
      setShown(lines.length);
      return;
    }
    if (shown >= lines.length) return;
    const t = window.setTimeout(() => setShown((n) => n + 1), 700);
    return () => window.clearTimeout(t);
  }, [animate, lines.length, reduce, shown]);

  return (
    <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-zinc-950", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-[11px] tracking-wide text-zinc-500">{title}</span>
      </div>
      <pre className="h-[280px] min-w-0 overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-zinc-300 sm:h-[320px] lg:h-[360px]">
        {lines.slice(0, shown).map((line, i) => (
          <div key={`${line.text}-${i}`} className={line.kind === "in" ? "text-white" : line.kind === "note" ? "text-zinc-500" : "text-[#f5c542]"}>
            {line.kind === "in" ? "> " : line.kind === "out" ? "< " : ""}
            {line.text}
          </div>
        ))}
      </pre>
    </div>
  );
}
