"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, animate } from "motion/react";
import { cn } from "@/lib/utils";

export function NumberTicker({
  value,
  className,
  suffix = "",
}: {
  value: number;
  className?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const finalText = value.toLocaleString("en-US") + suffix;
  const [text, setText] = useState(finalText);

  useEffect(() => {
    if (!inView || reduce) {
      setText(finalText);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setText(Math.round(v).toLocaleString("en-US") + suffix),
    });
    return () => controls.stop();
  }, [finalText, inView, reduce, suffix, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {text}
    </span>
  );
}
