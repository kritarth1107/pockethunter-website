import { More } from "@/components/More";
import { Pinout } from "@/components/Pinout";
import { Breadcrumbs, HardwareNav, PageHero, Sources } from "@/components/PageHero";
import { BOM } from "@/lib/hardware";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pinout, wiring and bill of materials",
  description:
    "GPIO map for the PocketHunter firmware on a FireBeetle 2 ESP32-P4: SDMMC, I2C OLED, LED, BOOT, and both USB ports, plus the parts the repository actually names.",
  path: "/hardware/wiring/",
});

export default function WiringPage() {
  return (
    <div className="wrap prose">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/hardware/", label: "Hardware" },
          { label: "Wiring & BOM" },
        ]}
      />
      <PageHero
        kicker="PH-DOC / 03.5"
        title="Pins, power, and the parts list."
        lede="Only the nets this firmware uses. No enclosure, cable, or price is in the repository."
      />
      <HardwareNav current="wiring" />
      <Pinout />

      <h2>Power</h2>
      <div className="bento cols-3">
        {[
          ["Either Type-C", "Powers the board"],
          ["U8 VBUS", "Straight to VCC_5V"],
          ["U5 VBUS", "1.5 A PTC on this port only"],
          ["Card VDD", "AO3401, GPIO45, on by default"],
          ["SD IO bank", "LDO_VO4 at 3.3 V"],
          ["Battery", "None described"],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="text-sm font-medium text-white">{t}</p>
            <p className="mt-1 text-xs text-zinc-500">{d}</p>
          </div>
        ))}
      </div>

      <h2>Bill of materials, as named in the repo</h2>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">Parts named by the firmware documentation</caption>
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">As specified</th>
              <th scope="col">Role</th>
              <th scope="col">Where</th>
            </tr>
          </thead>
          <tbody>
            {BOM.map((row) => (
              <tr key={row[0]}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <More summary="What is on the board, and what is added">
        <p>
          The flash, the MOSFET and the resistors are parts of the DFR1172, not a shopping list of loose
          components. The OLED and the microSD card are the pieces the firmware README adds to that board. An
          enclosure is mentioned only as a reason you might rotate the OLED 180°. No dimensions, material or
          fastener list is in the repository. Programming-port VBUS passes a 1.5 A PTC. That number is the fuse
          on that connector, not a measured draw of the device. Card VDD is on by default because of a 51 kΩ
          pull-down on GPIO45.
        </p>
      </More>
      <Sources
        files={[
          { path: "firmware/README.md", note: "Pin map with schematic citations S1–S4" },
          { path: "firmware/main/Kconfig.projbuild", note: "Every default GPIO" },
        ]}
      />
    </div>
  );
}
