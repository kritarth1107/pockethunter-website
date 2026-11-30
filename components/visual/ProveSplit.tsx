export function ProveSplit() {
  return (
    <figure>
      <div className="grid gap-4 md:grid-cols-2">
        <svg viewBox="0 0 360 220" className="h-auto w-full rounded-xl border border-white/10 bg-zinc-950" role="img" aria-label="The signature shows this device was attached">
          <rect x="110" y="40" width="140" height="90" rx="8" fill="#14160f" stroke="#f5c542" />
          <circle cx="180" cy="160" r="22" fill="none" stroke="#f5c542" strokeWidth="3" />
          <path d="M168 160 l8 8 16-18" fill="none" stroke="#f5c542" strokeWidth="3" />
        </svg>
        <svg viewBox="0 0 360 220" className="h-auto w-full rounded-xl border border-white/10 bg-zinc-950" role="img" aria-label="The signature does not prove the suspect PC was honest">
          <rect x="90" y="36" width="180" height="110" rx="10" fill="#18181b" stroke="#fb7185" />
          <text x="158" y="100" fill="#fb7185" fontSize="42" fontFamily="ui-sans-serif, system-ui">?</text>
        </svg>
      </div>
      <figcaption className="figure-cap text-center">Left: this device sealed this collection. Right: the suspect PC stays untrusted. The protocol says the signature does not prove that PC was honest.</figcaption>
    </figure>
  );
}

export function CollectionTimeline() {
  const marks = ["Plug", "Copy", "Hash", "Seal", "Report"];
  return (
    <figure>
      <svg viewBox="0 0 760 120" className="h-auto w-full" role="img" aria-label="Collection timeline from plug-in to the report">
        <path d="M40 60 H720" stroke="rgba(255,255,255,.2)" strokeWidth="2" />
        <circle r="6" fill="#f5c542" className="packet" style={{ offsetPath: 'path("M 40 60 H 720")' }} />
        {marks.map((m, i) => (
          <g key={m}>
            <circle cx={40 + i * 170} cy="60" r="8" fill="#09090b" stroke="#fafafa" />
            <text x={40 + i * 170 - 16} y="96" fill="#a1a1aa" fontSize="13" fontFamily="ui-sans-serif, system-ui">{m}</text>
          </g>
        ))}
      </svg>
      <figcaption className="figure-cap text-center">The collector copies and hashes. The report is a later step, on a different computer.</figcaption>
    </figure>
  );
}
