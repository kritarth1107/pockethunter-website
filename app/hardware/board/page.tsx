import { FlashMap } from "@/components/FlashMap";
import { JsonLd } from "@/components/JsonLd";
import { KeyPath } from "@/components/KeyPath";
import { More } from "@/components/More";
import { Breadcrumbs, HardwareNav, PageHero, Sources } from "@/components/PageHero";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "FireBeetle 2 ESP32-P4 board",
  description:
    "PocketHunter's controller is a DFRobot FireBeetle 2 ESP32-P4 (DFR1172): 16 MB W25Q128JV flash, eFuse ECDSA on chip revision v3.0+, Secure Boot v2 on release builds.",
  path: "/hardware/board/",
});

export default function BoardPage() {
  return (
    <div className="wrap prose">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "PocketHunter controller board",
          about: "DFRobot FireBeetle 2 ESP32-P4 (DFR1172)",
        }}
      />
      <Breadcrumbs
        items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Board" }]}
      />
      <PageHero
        kicker="PH-DOC / 03.1"
        title="The FireBeetle board."
        lede="DFR1172. Schematic V1.0, 2025-04-10. No custom PCB in this repository."
      />
      <HardwareNav current="board" />
      <KeyPath />
      <More summary="Toolchain, chip revision, and pins this firmware does not use">
        <p>
          The documented toolchain is ESP-IDF v5.5.6 (Docker image <code>espressif/idf:v5.5.6</code>), GCC 14.2.0,
          mbedTLS 3.6.7 and esptool 4.12.0. The default sdkconfig targets ESP32-P4 v3.x. The ECDSA peripheral path
          used for an eFuse key works only on revision v3.0 or later. On v1.x the firmware can only run with a
          development key, and it needs <code>sdkconfig.defaults.p4rev1</code> or it will not boot. DFRobot does
          not state the revision fitted; the firmware README notes that a forum user reported v1.0 on early boards.
        </p>
        <p>
          GPIOs the firmware README marks unavailable on this board: 14–19, 54 and 6 (ESP32-C6 co-processor SDIO),
          9 and 12 (PDM microphone), 37 and 38 (UART0). PocketHunter does not use that co-processor, the microphone
          or UART0. Logs go out over USB-Serial/JTAG.
        </p>
      </More>

      <h2>The key that signs a case</h2>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">Device key sources</caption>
          <thead>
            <tr>
              <th scope="col">keysrc</th>
              <th scope="col">Where the private key lives</th>
              <th scope="col">Accepted for casework</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>efuse</td>
              <td>
                An eFuse key block with purpose ECDSA_KEY (P-256). Read-protected. Software holds only a
                reference; the peripheral signs and can export the public key.
              </td>
              <td>Yes. This is what release analyzers expect.</td>
            </tr>
            <tr>
              <td>dev</td>
              <td>
                Generated on first boot from the RNG (SAR-ADC entropy is enabled) and stored in NVS. Nothing is
                burned. Erasing flash creates a new identity.
              </td>
              <td>No. Analyzers reject it. Licences accept it only with -allow-dev-keys, which the guide says not to use for field kits.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <More summary="Device ID, counter, and the flash-desolder hole">
        <p>
          At boot the firmware signs a test message and checks it with the exported public key. The device ID is
          the first 8 bytes of SHA-256 of the 65-byte uncompressed public key, printed as 16 upper-case hex
          characters. The protocol doc&apos;s example is <code>3F9A0C11D2E4B758</code>.
        </p>
        <p>
          The counter is a 32-bit value in NVS. It increments and is committed before each SEAL signature and
          before UNLOCK opens the protected sectors. It does not wrap. On an eFuse-key device the firmware burns
          the marker <code>PHC1</code> into the first 4 bytes of eFuse BLOCK3 if that block is blank. If the
          counter later vanishes while the marker is present, the device refuses to count or sign. The README is
          clear about the remaining hole: someone who desolders the external SPI flash can restore old encrypted
          NVS sectors. The P4 has no internal flash and no hardware monotonic counter large enough for 32 bits.
          Analyzers should flag a repeated or decreasing counter.
        </p>
      </More>

      <h2>16 MB flash map</h2>
      <p className="text-sm text-zinc-500">W25Q128JV. Click a region. Widths are eased so the small slices stay clickable.</p>
      <FlashMap />
      <More summary="Why the table starts at 0x10000 and has two app slots">
        <p>
          The chip named on the schematic is a W25Q128JV, 16 MB. That is the chip’s program storage, not the
          microSD card. The partition table starts at 0x10000 so a secure-boot and flash-encryption bootloader
          fits in front of it. Two app slots exist because the table cannot change once flash encryption is on.
          PH1 has no firmware-update command yet. The sizes in the panel are the ones in <code>partitions.csv</code>{" "}
          and <code>sdkconfig.defaults</code>.
        </p>
      </More>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">Custom partition table</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Size</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>nvs</td>
              <td>data / nvs</td>
              <td>0x6000</td>
              <td>Counter, and the dev key if there is no eFuse key</td>
            </tr>
            <tr>
              <td>otadata</td>
              <td>data / ota</td>
              <td>0x2000</td>
              <td>Selects the app slot</td>
            </tr>
            <tr>
              <td>nvs_keys</td>
              <td>data / nvs_keys</td>
              <td>0x1000</td>
              <td>Encrypted. NVS encryption keys</td>
            </tr>
            <tr>
              <td>ota_0</td>
              <td>app</td>
              <td>0x300000</td>
              <td>3 MB. The documented build used 474,176 bytes of this slot</td>
            </tr>
            <tr>
              <td>ota_1</td>
              <td>app</td>
              <td>0x300000</td>
              <td>Reserved for a future signed update</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Release lock-down</h2>
      <div className="bento cols-4">
        {[
          ["Secure Boot v2", "RSA-3072"],
          ["Flash encryption", "XTS-AES-128"],
          ["NVS encryption", "On"],
          ["JTAG", "Not allowed"],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="text-sm font-medium text-white">{t}</p>
            <p className="text-xs text-zinc-500">{d}</p>
          </div>
        ))}
      </div>
      <More summary="What the release sdkconfig turns on">
        <p>
          <code>sdkconfig.defaults.release</code> turns on Secure Boot v2 (RSA-3072), flash encryption in release
          mode (XTS-AES-128, key generated on the chip), Secure Download Mode and NVS encryption. The build does
          not sign binaries. JTAG is not allowed. First boot of that image burns fuses. See the{" "}
          <a href="/build/">build guide</a> before anyone runs it. Factory mode, which leaves the system partition
          writable without a token, must never be shipped.
        </p>
      </More>
      <Sources
        files={[
          { path: "firmware/README.md", note: "Chip, flash, key, unverified items" },
          { path: "firmware/partitions.csv", note: "Partition sizes" },
          { path: "firmware/sdkconfig.defaults", note: "16 MB flash, ECDSA, console" },
          { path: "firmware/sdkconfig.defaults.release", note: "Secure boot and encryption" },
          { path: "firmware/tools/PROVISIONING.md", note: "eFuse sequence and wipe guard" },
        ]}
      />
    </div>
  );
}
