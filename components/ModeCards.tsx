const MODES = [
  {
    k: "Boot",
    t: "PC starts from the device",
    points: ["Own OS never starts", "Disks opened read-only", "Secure Boot stays on", "No clipboard or processes"],
  },
  {
    k: "Live",
    t: "PC is already unlocked",
    points: ["START-HERE.exe or one command", "Programs, connections, clipboard", "Unlocked BitLocker is readable", "Same device can sign"],
  },
];

export function ModeCards() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {MODES.map((mode) => (
        <article key={mode.k} id={mode.k === "Boot" ? "boot" : "live"} className="rounded-xl border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{mode.k}</p>
          <p className="mt-1 text-lg font-medium tracking-tight">{mode.t}</p>
          <ul className="mt-3 space-y-1 text-sm text-zinc-400">
            {mode.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
