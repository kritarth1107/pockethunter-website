import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { OrbitDevice } from "@/components/visual/OrbitDevice";
import { PulseSchematic } from "@/components/visual/PulseSchematic";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Collector device hardware",
  description:
    "The PocketHunter device is a DFRobot FireBeetle 2 ESP32-P4 with a microSD card and a 128×64 SSD1306 OLED. Explore the parts the firmware actually uses.",
  path: "/hardware/",
});

export default function HardwarePage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "PocketHunter collector device",
          description:
            "USB collector built in this project on a DFRobot FireBeetle 2 ESP32-P4 (DFR1172), a microSD card and a 0.96 inch SSD1306 OLED. Firmware status: compiles, host-tested, not yet run on the board.",
          category: "Forensic USB device",
          brand: { "@type": "Brand", name: "PocketHunter" },
          url: `${SITE}/hardware/`,
          isRelatedTo: { "@type": "Product", name: "DFRobot FireBeetle 2 ESP32-P4", sku: "DFR1172" },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Hardware" }]} />
      <header className="page-hero">
        <h1>Turn the board.</h1>
        <p className="lede">Drag it. Click a part. This is the FireBeetle 2 the firmware targets, not a custom case.</p>
      </header>
      <HardwareNav current="overview" />
      <OrbitDevice />
      <div className="mt-12">
        <PulseSchematic />
      </div>
      <nav className="mt-8 flex flex-wrap gap-3 text-sm" aria-label="Hardware pages">
        <Link href="/hardware/board/" className="text-zinc-300 underline decoration-white/20 underline-offset-4">Board</Link>
        <Link href="/hardware/storage/" className="text-zinc-300 underline decoration-white/20 underline-offset-4">Storage</Link>
        <Link href="/hardware/display/" className="text-zinc-300 underline decoration-white/20 underline-offset-4">Display</Link>
        <Link href="/hardware/usb/" className="text-zinc-300 underline decoration-white/20 underline-offset-4">USB</Link>
        <Link href="/hardware/wiring/" className="text-zinc-300 underline decoration-white/20 underline-offset-4">Wiring</Link>
      </nav>
      <Sources
        files={[
          { path: "firmware/README.md", note: "Board, pins, USB, SD, OLED, unverified list" },
          { path: "firmware/main/Kconfig.projbuild", note: "GPIO defaults and disk size" },
          { path: "docs/DEVICE-PROTOCOL.md", note: "USB identity, disk layout, PH1" },
        ]}
      />
    </div>
  );
}
