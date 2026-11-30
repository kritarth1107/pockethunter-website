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
        <h1>One card. One disk.</h1>
        <p className="lede">Hover the bar. Watch copies land in the evidence region.</p>
      </header>
      <HardwareNav current="storage" />
      <DiskBar />
      <div className="mt-12">
        <SdPackets />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Why one LUN, and the bus</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            UEFI firmware based on EDK2/OVMF would not boot a two-LUN device in testing. The card is one disk.
            The disk reports itself writable. Writes that touch the MBR, the gap, or PH-SYSTEM are refused with
            DATA PROTECT unless UNLOCK was accepted. Default system size is 4 GiB, so the protected range is
            8,390,656 sectors. A card smaller than that plus 64 MiB is refused with “SD card too small”.
          </p>
          <p>
            SDMMC slot 0, 4-bit: CLK 43, CMD 44, D0–D3 on 39–42, power on GPIO45 through an AO3401. There is no
            card-detect GPIO. 40 MHz is the Kconfig setting. The “25 MB/s” line is that setting’s help text, not
            a measured speed. 128 GB is an example in the firmware README.
          </p>
        </div>
      </details>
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
