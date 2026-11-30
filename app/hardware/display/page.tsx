import { FeatureRow } from "@/components/FeatureRow";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { ShineBorder } from "@/components/ui/shine-border";
import { OledTheater } from "@/components/visual/OledTheater";
import { WaveLines } from "@/components/visual/WaveLines";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "SSD1306 status display",
  description:
    "PocketHunter's 0.96 inch SSD1306 shows boot, connected, progress and DONE. I2C on GPIO7 and GPIO8, address 0x3C, 128×64.",
  path: "/hardware/display/",
});

export default function DisplayPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Display" }]} />
      <header className="page-hero">
        <p className="kicker">Display</p>
        <h1>The screen, pixel for pixel.</h1>
        <p className="lede">Five states from ph_screen.c. Pick one, or let them step. The caption says what the officer is seeing.</p>
      </header>
      <HardwareNav current="display" />

      <FeatureRow
        eyebrow="128 × 64"
        title="A status face, not a menu."
        visual={
          <ShineBorder>
            <div className="p-4">
              <OledTheater />
            </div>
          </ShineBorder>
        }
      >
        <p>
          The panel is a 0.96 inch SSD1306, 128×64, one bit per pixel, on I2C. VCC goes to 3V3, GND to GND, SDA
          to IO7, SCL to IO8. The board pull-ups are 2.2 kΩ. The address defaults to 0x3C at 400 kHz. Some modules
          use 0x3D. CONFIG_PH_OLED_ROTATE_180 flips the picture when the module is mounted the other way up.
        </p>
        <p>
          The face is a 5×7 font in a 6×8 cell, 21 columns by 8 rows. A missing panel is not a failure. The
          repository does not name an enclosure, a cable, or a panel color. The green LED on GPIO3 is a separate
          part: it lights while a host has configured USB, and it is not one of these pixels.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="The two wires"
        title="SDA and SCL move. The clock trace is the card, not the screen."
        visual={<WaveLines />}
      >
        <p>
          I2C is configured at 400 kHz. The SD slot is configured at 40 MHz. The drawing shows which lines the
          firmware drives. It is not a scope capture and it is not a timing measurement.
        </p>
        <p>
          Progress text on the panel is whatever the collector sends with SHOW. “Remove device” is the live
          collector’s DONE text. Boot mode uses a different string, “DONE - remove device”.
        </p>
      </FeatureRow>

      <Sources
        files={[
          { path: "firmware/README.md", note: "OLED wiring and a missing panel is fine" },
          { path: "firmware/main/ph_screen.c", note: "Pixel layout of each state" },
          { path: "docs/DEVICE-PROTOCOL.md", note: "SHOW, DONE, and the screen-state table" },
        ]}
      />
    </div>
  );
}
