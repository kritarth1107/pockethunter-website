"use client";

import { useEffect, useId, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  pathColor = "rgba(255,255,255,0.16)",
  pathWidth = 1.5,
  gradientStartColor = "#f5c542",
  gradientStopColor = "#fb7185",
  duration = 4,
  delay = 0,
}: {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  duration?: number;
  delay?: number;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  const [path, setPath] = useState("");
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => {
      const container = containerRef.current;
      const from = fromRef.current;
      const to = toRef.current;
      if (!container || !from || !to) return;
      const c = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const startX = a.left - c.left + a.width / 2;
      const startY = a.top - c.top + a.height / 2;
      const endX = b.left - c.left + b.width / 2;
      const endY = b.top - c.top + b.height / 2;
      const midX = (startX + endX) / 2;
      const midY = (startY + endY) / 2 - curvature;
      setBox({ w: c.width, h: c.height });
      setPath(`M ${startX},${startY} Q ${midX},${midY} ${endX},${endY}`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [containerRef, curvature, fromRef, toRef]);

  return (
    <svg
      fill="none"
      width={box.w}
      height={box.h}
      viewBox={`0 0 ${box.w} ${box.h}`}
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden
    >
      <path d={path} stroke={pathColor} strokeWidth={pathWidth} strokeLinecap="round" />
      {!reduce && path ? (
        <path d={path} stroke={`url(#${id})`} strokeWidth={pathWidth} strokeLinecap="round" />
      ) : null}
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={
            reduce
              ? undefined
              : {
                  x1: reverse ? ["90%", "-10%"] : ["10%", "110%"],
                  x2: reverse ? ["100%", "0%"] : ["0%", "100%"],
                  y1: ["0%", "0%"],
                  y2: ["0%", "0%"],
                }
          }
          transition={{ delay, duration, ease: "linear", repeat: Infinity, repeatDelay: 0 }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} />
          <stop offset="32.5%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
