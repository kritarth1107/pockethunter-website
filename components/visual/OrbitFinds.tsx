const ICONS = [
  { label: "Seeds", d: "M12 3c2 4 2 6 0 10 4-1 7 2 7 6a7 7 0 1 1-14 0c0-4 3-7 7-6-2-4-2-6 0-10z" },
  { label: "Wallets", d: "M4 7h16v12H4z M4 7l8-4 8 4 M16 13h3" },
  { label: "Browser", d: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 0c2 2.5 3 5 3 8s-1 5.5-3 8c-2-2.5-3-5-3-8s1-5.5 3-8zM4 12h16" },
  { label: "Phone", d: "M8 3h8v18H8z M11 18h2" },
  { label: "Chats", d: "M5 6h14v9H8l-3 3z" },
  { label: "Keys", d: "M14 8a4 4 0 1 0-3.5 6H8v2H6v2H4v-3l6.2-2.2A4 4 0 0 0 14 8z" },
];

export function OrbitFinds() {
  return (
    <figure>
      <div className="relative mx-auto h-[360px] w-[360px] max-w-full">
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f5c542]/50 bg-zinc-950" />
        <div className="spin-orbit absolute inset-6">
          {ICONS.map((icon, i) => {
            const angle = (i / ICONS.length) * Math.PI * 2;
            const r = 42;
            const left = 50 + Math.cos(angle) * r;
            const top = 50 + Math.sin(angle) * r;
            return (
              <div key={icon.label} className="absolute" style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}>
                <div className="spin-orbit-rev flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-zinc-950">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                    <path d={icon.d} fill="none" stroke="#fafafa" strokeWidth="1.6" />
                  </svg>
                  <span className="sr-only">{icon.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="figure-cap text-center">What the collector is built to copy: seeds, wallets, browser traces, an Android phone over USB, chats, and keys.</figcaption>
    </figure>
  );
}
