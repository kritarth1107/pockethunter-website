const STEPS = [
  ["1", "Secure Boot v2", "RSA-3072 on a release image"],
  ["2", "Flash encryption", "XTS-AES-128, key born on the chip"],
  ["3", "eFuse ECDSA", "P-256, software cannot read it back"],
  ["4", "PH1 seal", "Signs the collection counter and hash"],
];

export function KeyPath() {
  return (
    <div>
      <div className="bento cols-4">
        {STEPS.map(([n, title, line]) => (
          <div key={n}>
            <p className="font-mono text-[11px] text-zinc-500">{n}</p>
            <p className="mt-1 text-sm font-medium text-white">{title}</p>
            <p className="mt-1 text-xs text-zinc-500">{line}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <article className="rounded-xl border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5c542]">keysrc=efuse</p>
          <p className="mt-2 text-sm text-zinc-300">eFuse block, purpose ECDSA_KEY. Release analyzers accept this.</p>
        </article>
        <article className="rounded-xl border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">keysrc=dev</p>
          <p className="mt-2 text-sm text-zinc-300">Software key in NVS. Analyzers reject it for casework.</p>
        </article>
      </div>
    </div>
  );
}
