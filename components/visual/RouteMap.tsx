export function RouteMap() {
  return (
    <figure>
      <svg viewBox="0 0 760 260" className="h-auto w-full" role="img" aria-label="Every collection path ends at the analyzer">
        {[
          [80, 30, "Device"],
          [80, 90, "Boot stick"],
          [80, 150, "Pen drive"],
          [80, 210, "Android"],
        ].map(([x, y, label]) => (
          <g key={String(label)}>
            <rect x={Number(x)} y={Number(y)} width="120" height="40" rx="8" fill="#18181b" stroke="#3f3f46" />
            <text x={Number(x) + 16} y={Number(y) + 26} fill="#fafafa" fontSize="14" fontFamily="ui-sans-serif, system-ui">{label}</text>
            <path d={`M${Number(x) + 120} ${Number(y) + 20} H420 V130`} fill="none" stroke="rgba(255,255,255,.25)" />
          </g>
        ))}
        <circle r="4" fill="#f5c542" className="packet" style={{ offsetPath: 'path("M 200 50 H 420 V 130")' }} />
        <circle r="4" fill="#fafafa" className="packet" style={{ offsetPath: 'path("M 200 170 H 420 V 130")', animationDelay: ".6s" }} />
        <rect x="500" y="100" width="180" height="70" rx="12" fill="#18181b" stroke="#f5c542" />
        <text x="540" y="142" fill="#fafafa" fontSize="16" fontFamily="ui-sans-serif, system-ui">Analyzer</text>
      </svg>
      <figcaption className="figure-cap text-center">Boot stick and pen drive do not get a device signature. The analyzer still checks file hashes.</figcaption>
    </figure>
  );
}

export function SequenceStrip() {
  const cmds = ["HELLO", "INFO", "SHOW", "SEAL", "DONE"];
  return (
    <figure>
      <svg viewBox="0 0 760 200" className="h-auto w-full" role="img" aria-label="PH1 commands in order, one line each way">
        <text x="40" y="36" fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">host</text>
        <text x="640" y="36" fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">device</text>
        <path d="M80 50 V180" stroke="rgba(255,255,255,.2)" />
        <path d="M680 50 V180" stroke="rgba(255,255,255,.2)" />
        {cmds.map((cmd, i) => (
          <g key={cmd}>
            <path d={`M80 ${70 + i * 22} H680`} stroke={i % 2 ? "rgba(245,197,66,.7)" : "rgba(255,255,255,.45)"} />
            <circle r="3.5" fill={i % 2 ? "#f5c542" : "#fafafa"} className="packet" style={{ offsetPath: `path("M 80 ${70 + i * 22} H 680")`, animationDuration: "2.2s", animationDelay: `${i * 0.25}s` }} />
            <text x="300" y={66 + i * 22} fill="#e4e4e7" fontSize="12" fontFamily="ui-monospace, monospace">{cmd}</text>
          </g>
        ))}
      </svg>
      <figcaption className="figure-cap text-center">One ASCII line in. Exactly one OK or ERR line back. Firmware in this tree is 1.0.0.</figcaption>
    </figure>
  );
}
