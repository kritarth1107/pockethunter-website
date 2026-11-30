import Link from "next/link";

const PATHS = [
  { href: "#boot", k: "01", t: "Boot the PC", d: "Choose the device in the boot menu. Wait for DONE." },
  { href: "#live", k: "02", t: "Live collection", d: "START-HERE.exe, or one Linux command." },
  { href: "#stick", k: "03", t: "Boot stick", d: "2 GB USB stick. Not device-signed." },
  { href: "#pen", k: "04", t: "Pen drive", d: "Live mode only. exFAT, Collect.exe." },
  { href: "#android", k: "05", t: "Android", d: "ADB over USB. No app on the phone." },
  { href: "#analyze", k: "06", t: "Analyze", d: "Investigator PC. HTML, Excel, PDF." },
];

export function StartPaths() {
  return (
    <div className="bento cols-3">
      {PATHS.map((p) => (
        <Link key={p.href} href={p.href} className="block text-white no-underline hover:bg-white/[0.03]">
          <p className="font-mono text-[11px] text-zinc-500">{p.k}</p>
          <p className="mt-1 font-medium tracking-tight">{p.t}</p>
          <p className="mt-1 text-sm text-zinc-500">{p.d}</p>
        </Link>
      ))}
    </div>
  );
}
