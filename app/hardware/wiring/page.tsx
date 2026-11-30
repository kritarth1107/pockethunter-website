import { FeatureRow } from "@/components/FeatureRow";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { MagicCard } from "@/components/ui/magic-card";
import { PulseSchematic } from "@/components/visual/PulseSchematic";
import { WaveLines } from "@/components/visual/WaveLines";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pinout, wiring and bill of materials",
  description:
    "GPIO map for the PocketHunter firmware on a FireBeetle 2 ESP32-P4: SDMMC, I2C OLED, LED, BOOT, and both USB ports, plus the parts the repository actually names.",
  path: "/hardware/wiring/",
});

const PINS = [
  ["GPIO7 / GPIO8", "OLED SDA and SCL. 2.2 kΩ pull-ups. 400 kHz."],
  ["GPIO39–44", "SD D0–D3, CLK, CMD. Slot 0, 4-bit."],
  ["GPIO45", "SD power, active low, through an AO3401. On by default."],
  ["GPIO3", "User LED, active high, through 2.2 kΩ. On while USB is configured."],
  ["GPIO35", "BOOT, active low. Hold two seconds and the protected sectors lock again."],
  ["GPIO25 / GPIO24", "U5 programming port. Logs and flashing. Not the evidence port."],
];

export default function WiringPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Wiring & BOM" }]} />
      <header className="page-hero">
        <p className="kicker">Wiring</p>
        <h1>Follow a signal.</h1>
        <p className="lede">Click a bus. The pulse stays on the nets this firmware uses. The pins below are the ones Kconfig sets.</p>
      </header>
      <HardwareNav current="wiring" />

      <FeatureRow
        eyebrow="Pin map"
        title="These GPIOs are spoken for. Several others are not free."
        visual={<PulseSchematic />}
      >
        <p>
          The firmware README cites the FireBeetle schematic for each of these nets. GPIO14–19 and GPIO54 are
          the ESP32-C6 SDIO link. GPIO6 is also on that link. GPIO9 and GPIO12 are the PDM microphone. GPIO37
          and GPIO38 are UART0. Logs from this firmware go out over USB-Serial/JTAG, not that UART.
        </p>
        <ul>
          {PINS.map(([pin, why]) => (
            <li key={pin}>
              <strong className="text-zinc-200">{pin}. </strong>
              {why}
            </li>
          ))}
        </ul>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="What moves"
        title="The traces are which lines the firmware clocks, not a measurement."
        visual={<WaveLines />}
      >
        <p>
          Either Type-C port powers the board. U8 VBUS is wired straight to VCC_5V. U5 VBUS passes a 1.5 A PTC.
          That number is the fuse on that connector, not a measured device current. The SD IO bank uses on-chip
          LDO_VO4 at 3.3 V. No battery is described.
        </p>
        <p>
          Named parts: FireBeetle 2 ESP32-P4 (DFR1172), W25Q128JV, a microSD card, a 0.96 inch SSD1306, and the
          AO3401 already on the board. The flash, MOSFET, and the 2.2 kΩ and 51 kΩ resistors are part of DFR1172.
          The OLED and the card are what the firmware README adds. No enclosure dimensions and no prices are in
          the repository.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">What the repository names</p>
        <h2>A short bill of materials, and nothing that was not written down.</h2>
        <div className="magic-grid cols-3 mt-6">
          {[
            ["DFR1172", "The FireBeetle 2 the firmware is written for. Flash, MOSFET and resistors come with it."],
            ["W25Q128JV", "16 MB SPI flash on that board. The program image lives here. The case does not."],
            ["microSD", "Added by the build. 128 GB in the README is an example. One disk, two regions."],
            ["SSD1306", "0.96 inch, 128×64, I2C. Optional. A missing panel is not a failure."],
            ["AO3401", "Already on the board. Gates card power from GPIO45."],
            ["No case, no price", "The enclosure is mentioned only as a reason to rotate the OLED. No dimensions. No prices."],
          ].map(([title, text]) => (
            <MagicCard key={title}>
              <h3>{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </MagicCard>
          ))}
        </div>
      </section>

      <Sources
        files={[
          { path: "firmware/README.md", note: "Pin map with schematic citations" },
          { path: "firmware/main/Kconfig.projbuild", note: "Every default GPIO" },
        ]}
      />
    </div>
  );
}
