import type { ReactNode } from "react";

export function More({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="seo">
      <summary>{summary}</summary>
      <div className="prose">{children}</div>
    </details>
  );
}
