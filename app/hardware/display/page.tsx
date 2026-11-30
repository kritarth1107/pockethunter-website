import { More } from "@/components/More";
import { OledDemo } from "@/components/OledScreen";
import { Breadcrumbs, HardwareNav, PageHero, Sources } from "@/components/PageHero";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "SSD1306 status display",
  description:
    "PocketHunter's 0.96 inch SSD1306 shows boot, connected, progress and DONE. I2C on GPIO7 and GPIO8, address 0x3C, 128×64.",
  path: "/hardware/display/",
});

export default function DisplayPage() {
  return (
    <div className="wrap prose">
      <Breadcrumbs
        items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Display" }]}
      />
      <PageHero
        kicker="PH-DOC / 03.3"
        title="A 128×64 screen, four states."
        lede="Ready, Connected, a progress bar, then DONE. A missing panel is not a failure."
      />
      <HardwareNav current="display" />
      <div className="split">
        <OledDemo />
        <div>
          <h2>Wiring</h2>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">OLED wiring</caption>
              <thead>
                <tr>
                  <th scope="col">OLED pin</th>
                  <th scope="col">FireBeetle 2 ESP32-P4</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>VCC</td><td>3V3</td></tr>
                <tr><td>GND</td><td>GND</td></tr>
                <tr><td>SDA</td><td>IO7</td></tr>
                <tr><td>SCL</td><td>IO8</td></tr>
              </tbody>
            </table>
          </div>
          <div className="bento cols-2">
            {[
              ["Address", "0x3C, some modules 0x3D"],
              ["Clock", "400 kHz"],
              ["Pull-ups", "2.2 kΩ to 3V3, on the board"],
              ["Rotate", "CONFIG_PH_OLED_ROTATE_180"],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="text-xs uppercase tracking-wide text-zinc-500">{t}</p>
                <p className="text-sm text-white">{d}</p>
              </div>
            ))}
          </div>
          <More summary="Pull-ups, rotation, and what the repo does not specify">
            <p>
              Board pull-ups are 2.2 kΩ to 3V3, so the module&apos;s own pull-ups may stay. I2C defaults to address
              0x3C and 400 kHz. Some modules use 0x3D. <code>CONFIG_PH_OLED_ROTATE_180</code> flips the picture if
              a mount places the glass upside down. The repository does not specify an enclosure, a cable, or a
              particular OLED colour. The framebuffer is 1-bit.
            </p>
          </More>
        </div>
      </div>

      <h2>What each state shows</h2>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">OLED screen states</caption>
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Layout in ph_screen.c</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Power on</td>
              <td>PocketHunter, a rule, the device ID, then Ready, No SD card, or another status such as Counter error.</td>
            </tr>
            <tr>
              <td>Host configured, no SHOW yet</td>
              <td>Connected, large, then “Start the PC from this device, or open START-HERE”.</td>
            </tr>
            <tr>
              <td>SHOW pct text</td>
              <td>A bar for 0–100, or no bar if pct is “-”. Text is word-wrapped to 3 lines of 21 characters.</td>
            </tr>
            <tr>
              <td>DONE text</td>
              <td>DONE at 3× scale, then the text the collector sent. The live collector sends “Remove device” (cmd/collect). Boot mode sends “DONE - remove device”, waits eight seconds, and powers the PC off (cmd/phboot). The officer sheet for both says to remove the device when the screen shows DONE.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <More summary="Font cell and the LED">
        <p>
          The face is a 5×7 font in a 6×8 cell, so the panel is 21 columns by 8 rows. Glyphs are the Adafruit-GFX
          classic font, BSD, vendored in the firmware. The green user LED (GPIO3) is separate: it lights while a
          host has configured the USB device, and it is not a pixel on this panel.
        </p>
      </More>
      <Sources
        files={[
          { path: "firmware/README.md", note: "OLED wiring and the note that a missing panel is fine" },
          { path: "firmware/main/ph_screen.c", note: "Exact pixel layout of each state" },
          { path: "docs/DEVICE-PROTOCOL.md", note: "SHOW, DONE, and the screen-state table" },
          { path: "firmware/third_party_licenses/Adafruit-GFX-LICENSE.txt", note: "Font licence" },
        ]}
      />
    </div>
  );
}
