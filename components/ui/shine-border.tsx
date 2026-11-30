import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ShineBorder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("shine-wrap", className)}>
      <div className="shine-inner">{children}</div>
    </div>
  );
}
