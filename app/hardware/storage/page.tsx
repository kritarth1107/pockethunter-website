import { FeatureRow } from "@/components/FeatureRow";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { SdPackets } from "@/components/visual/PacketLane";
import { DiskBar } from "@/components/visual/ProportionBar";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "microSD evidence disk",
  description:
    "PocketHunter exposes the whole microSD card as one USB disk. PH-SYSTEM refuses writes while locked. PH-EVIDENCE accepts them. The disk itself is reported writable. SDMMC slot 0, 4-bit, 40 MHz.",
  path: "/hardware/storage/",
});

export default function StoragePage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Storage" }]} />
      <header className="page-hero">
        <p className="kicker">Storage</p>
        <h1>One card. One disk.</h1>
        <p className="lede">Hover a region. The packets show where a copy is allowed to land.</p>
      </header>
      <HardwareNav current="storage" />

      <FeatureRow
        eyebrow="The layout"
        title="PH-SYSTEM holds the tools. PH-EVIDENCE holds the case."
        visual={<DiskBar />}
      >
        <p>
          UEFI firmware based on EDK2/OVMF would not boot a two-LUN device in testing, so the card is one disk.
          The disk reports itself writable. That is not the same as every sector accepting a write. Writes that
          touch the MBR, the gap, or PH-SYSTEM are refused with DATA PROTECT unless UNLOCK was accepted.
        </p>
        <p>
          The default system size is 4 GiB FAT32, so the protected range is 8,390,656 sectors. PH-SYSTEM carries
          the boot files and START-HERE. PH-EVIDENCE is exFAT, and Cases/ is written there. A card smaller than
          the system size plus 64 MiB is refused with “SD card too small”. The 128 GB figure in the firmware
          README is an example.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="The bus"
        title="Four data lines, a clock, and power that is on by default."
        visual={<SdPackets />}
      >
        <p>
          SDMMC slot 0, 4-bit: CLK GPIO43, CMD GPIO44, D0–D3 on GPIO39–42. Card VDD is ESP_3V3 through an AO3401
          gated by GPIO45 (active low). A 51 kΩ pull-down holds the card on by default. There is no card-detect
          GPIO. The SD IO bank uses on-chip LDO_VO4 at 3.3 V. UHS-I is not used, because there is no 1.8 V switch.
        </p>
        <p>
          40 MHz is the Kconfig clock. The help text calls that “SD High Speed (25 MB/s bus)”. That sentence is
          the comment, not a measured speed. Running 4-bit at 40 MHz with the board’s 51 kΩ pull-ups has not been
          verified on hardware.
        </p>
      </FeatureRow>

      <Sources
        files={[
          { path: "firmware/README.md", note: "SD pins, power, sense codes, card-size rule" },
          { path: "docs/DEVICE-PROTOCOL.md", note: "Disk layout and the one-LUN reason" },
          { path: "firmware/main/Kconfig.projbuild", note: "Slot, frequency, LDO, system size" },
        ]}
      />
    </div>
  );
}
