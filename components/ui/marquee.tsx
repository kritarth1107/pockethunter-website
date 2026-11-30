"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("marquee-viewport overflow-hidden", className)}>
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {children}
        <div className="marquee-clone flex items-center gap-10" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
