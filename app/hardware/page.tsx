import Link from "next/link";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { OrbitDevice } from "@/components/visual/OrbitDevice";
import { PulseSchematic } from "@/components/visual/PulseSchematic";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Collector device hardware",
  description:
    "The PocketHunter device is a DFRobot FireBeetle 2 ESP32-P4 with a microSD card and a 128×64 SSD1306 OLED. Explore the parts the firmware actually uses.",
  path: "/hardware/",
});

const PAGES = [
  ["/hardware/board/", "Board", "16 MB W25Q128JV, Secure Boot v2, and the eFuse key path."],
  ["/hardware/storage/", "Storage", "One USB disk. PH-SYSTEM locked. PH-EVIDENCE accepts the copies."],
  ["/hardware/display/", "Display", "128×64 SSD1306. The states the firmware actually draws."],
  ["/hardware/usb/", "USB & PH1", "CDC-ACM plus one LUN, and the line protocol."],
  ["/hardware/wiring/", "Wiring", "The GPIOs this firmware uses, and the parts the repo names."],
];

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
        <p className="kicker">Hardware</p>
        <h1>The board this firmware targets.</h1>
        <p className="lede">
          A DFRobot FireBeetle 2 ESP32-P4, a microSD card, and a 0.96 inch SSD1306. Drag the picture. It is not a custom case.
        </p>
      </header>
      <HardwareNav current="overview" />

      <FeatureRow
        eyebrow="The device"
        title="Click a part. The line under the board is what the firmware uses it for."
        visual={
          <div className="relative overflow-hidden rounded-2xl">
            <BorderBeam />
            <OrbitDevice />
          </div>
        }
      >
        <p>
          The controller is DFR1172, schematic V1.0 dated 2025-04-10. This repository does not add a custom PCB.
          The firmware README mentions an enclosure only as a reason to set CONFIG_PH_OLED_ROTATE_180. There is
          no case size, cable, or part number.
        </p>
        <p>
          The firmware compiles and its host tests pass. It has not been run on the board yet. High-Speed USB
          enumeration, UEFI boot on real PCs, the SD bus at 40 MHz with the board’s pull-ups, OLED contrast, and
          eFuse signing on real v3.x silicon are still unverified.
        </p>
        <ul>
          <li>ESP32-P4, with a production key only on chip revision v3.0 or later.</li>
          <li>W25Q128JV, 16 MB. Evidence is not stored in that flash.</li>
          <li>Either Type-C port powers the board. No battery is described.</li>
        </ul>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="The nets"
        title="Three buses. Click one and the pulse stays on those wires."
        visual={<PulseSchematic />}
      >
        <p>
          The OLED is I2C. The card is SDMMC slot 0, 4-bit. The collector talks to the PC on schematic U8, the
          High-Speed USB port. Schematic U5 is the programming port: logs, flashing, and espefuse. It is not the
          evidence port.
        </p>
        <p>
          Slot 0 pins are fixed in Kconfig. Which physical socket is silk-screened HIGH-SPEED USB OTG has not been
          checked against a board. The pulses are the nets this firmware uses, not a scope capture.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Go further</p>
        <h2>The same board, one subject at a time.</h2>
        <div className="magic-grid cols-3 mt-6">
          {PAGES.map(([href, title, text]) => (
            <MagicCard key={href}>
              <h3>
                <Link href={href}>{title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </MagicCard>
          ))}
        </div>
      </section>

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
