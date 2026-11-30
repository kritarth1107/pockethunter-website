export function WaveLines() {
  return (
    <figure>
      <svg viewBox="0 0 760 220" className="h-auto w-full rounded-xl border border-white/10 bg-zinc-950" role="img" aria-label="Illustrated edges on SDA, SCL, and SD clock. Not a scope capture.">
        {[
          ["SDA · GPIO7", 40, "#fb7185"],
          ["SCL · GPIO8", 100, "#fb7185"],
          ["CLK · GPIO43", 160, "#f5c542"],
        ].map(([label, y, color]) => (
          <g key={String(label)}>
            <text x="16" y={Number(y) - 8} fill="#a1a1aa" fontSize="12" fontFamily="ui-monospace, monospace">{label}</text>
            <path
              d={`M140 ${y} h20 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16 h80`}
              fill="none"
              stroke={String(color)}
              strokeWidth="2"
              strokeDasharray="8 6"
              className="wave-move"
            />
          </g>
        ))}
      </svg>
      <figcaption className="figure-cap text-center">I2C is configured at 400 kHz. The SD slot is configured at 40 MHz. These traces show which lines move, not a measured waveform.</figcaption>
    </figure>
  );
}
