import Link from "next/link";
import type { ReactNode } from "react";

export function ShimmerButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="shimmer-btn">
      <span>{children}</span>
    </Link>
  );
}
