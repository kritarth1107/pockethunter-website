import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { PulseSchematic } from "@/components/visual/PulseSchematic";
import { WaveLines } from "@/components/visual/WaveLines";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pinout, wiring and bill of materials",
  description:
    "GPIO map for the PocketHunter firmware on a FireBeetle 2 ESP32-P4: SDMMC, I2C OLED, LED, BOOT, and both USB ports, plus the parts the repository actually names.",
  path: "/hardware/wiring/",
});

export default function WiringPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Wiring & BOM" }]} />
      <header className="page-hero">
        <h1>Follow a signal.</h1>
        <p className="lede">Click a bus. The pulse stays on the nets this firmware uses.</p>
      </header>
      <HardwareNav current="wiring" />
      <PulseSchematic />
      <div className="mt-12">
        <WaveLines />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Power and the parts the repo names</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            Either Type-C port powers the board. U8 VBUS is wired straight to VCC_5V. U5 VBUS passes a 1.5 A PTC.
            That number is the fuse on that connector, not a measured device current. Card VDD is ESP_3V3 through
            an AO3401 gated by GPIO45, on by default because of a 51 kΩ pull-down. The SD IO bank uses on-chip
            LDO_VO4 at 3.3 V. No battery is described.
          </p>
          <p>
            Named parts: FireBeetle 2 ESP32-P4 (DFR1172), W25Q128JV, a microSD card, a 0.96 inch SSD1306, and the
            AO3401 already on the board. The flash, MOSFET, and resistors are part of DFR1172. The OLED and the
            card are what the firmware README adds. No enclosure dimensions and no prices are in the repository.
          </p>
        </div>
      </details>
      <Sources
        files={[
          { path: "firmware/README.md", note: "Pin map with schematic citations" },
          { path: "firmware/main/Kconfig.projbuild", note: "Every default GPIO" },
        ]}
      />
    </div>
  );
}
