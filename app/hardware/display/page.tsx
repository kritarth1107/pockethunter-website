import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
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
        <h1>The screen, pixel for pixel.</h1>
        <p className="lede">Five states from ph_screen.c. Pick one, or let them step.</p>
      </header>
      <HardwareNav current="display" />
      <OledTheater />
      <div className="mt-12">
        <WaveLines />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Wiring and font</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            VCC to 3V3, GND to GND, SDA to IO7, SCL to IO8. Board pull-ups are 2.2 kΩ. Address defaults to 0x3C
            at 400 kHz. Some modules use 0x3D. CONFIG_PH_OLED_ROTATE_180 flips the picture. The repository does
            not name an enclosure, a cable, or a panel color. The face is a 5×7 font in a 6×8 cell, 21 by 8.
            The green LED on GPIO3 is separate from these pixels.
          </p>
        </div>
      </details>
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
