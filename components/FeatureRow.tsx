import type { ReactNode } from "react";

export function FeatureRow({
  eyebrow,
  title,
  children,
  visual,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <section className={`feature-row${flip ? " is-flip" : ""}`}>
      <div className="feature-copy">
        <p className="kicker">{eyebrow}</p>
        <h2>{title}</h2>
        <div className="feature-body">{children}</div>
      </div>
      <div className="feature-visual">{visual}</div>
    </section>
  );
}
