import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { FuseFlow } from "@/components/visual/FuseFlow";
import { FlashBar } from "@/components/visual/ProportionBar";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "FireBeetle 2 ESP32-P4 board",
  description:
    "PocketHunter's controller is a DFRobot FireBeetle 2 ESP32-P4 (DFR1172): 16 MB W25Q128JV flash, eFuse ECDSA on chip revision v3.0+, Secure Boot v2 on release builds.",
  path: "/hardware/board/",
});

export default function BoardPage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "PocketHunter controller board",
          about: "DFRobot FireBeetle 2 ESP32-P4 (DFR1172)",
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "Board" }]} />
      <header className="page-hero">
        <p className="kicker">Board</p>
        <h1>Flash, then the key.</h1>
        <p className="lede">DFR1172. Schematic V1.0, 2025-04-10. No custom PCB in this repository.</p>
      </header>
      <HardwareNav current="board" />

      <FeatureRow
        eyebrow="16 MB SPI flash"
        title="The program lives in ota_0. Evidence does not."
        visual={<FlashBar />}
      >
        <p>
          The flash is a W25Q128JV. The partition table starts at 0x10000. nvs is 24 KiB and holds the counter,
          plus a development key when there is no eFuse key. otadata is 8 KiB and chooses ota_0 or ota_1.
          nvs_keys is 4 KiB and encrypted. Each OTA slot is 3 MB. The rest of the 16 MB is unused.
        </p>
        <p>
          The documented build, pockethunter.bin, is 474,176 bytes inside the ota_0 slot. That is the size of
          that build, not a measurement from a physical board. PH1 has no update command yet, so ota_1 is reserved.
          The toolchain in the docs is ESP-IDF v5.5.6, GCC 14.2.0, mbedTLS 3.6.7, and esptool 4.12.0.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="Release lock-down"
        title="A development key lives in NVS. A release image burns fuses."
        visual={<FuseFlow />}
      >
        <p>
          The eFuse ECDSA path needs ESP32-P4 revision v3.0 or later. On v1.x the firmware can only use a
          development key, and it needs sdkconfig.defaults.p4rev1. DFRobot does not state the revision fitted.
          A forum report of early boards said v1.0. Treat the fitted revision as unknown until you read it.
        </p>
        <p>
          keysrc=efuse is the key release analyzers accept. keysrc=dev is an NVS software key and is rejected
          for casework. The device ID is the first 8 bytes of SHA-256 of the 65-byte uncompressed public key,
          printed as 16 upper-case hex characters. The protocol example is 3F9A0C11D2E4B758. The counter is 32
          bits in NVS. It increments before SEAL and before a successful UNLOCK, and it does not wrap.
        </p>
        <ul>
          <li>Secure Boot v2 is RSA-3072 on a release image.</li>
          <li>Flash encryption is XTS-AES-128. The key is born on the chip.</li>
          <li>A release build can burn the marker PHC1 into eFuse BLOCK3 if that block is blank.</li>
        </ul>
      </FeatureRow>

      <Sources
        files={[
          { path: "firmware/README.md", note: "Chip, flash, key, unverified items" },
          { path: "firmware/partitions.csv", note: "Partition sizes" },
          { path: "firmware/sdkconfig.defaults", note: "16 MB flash, ECDSA, console" },
          { path: "firmware/sdkconfig.defaults.release", note: "Secure boot and encryption" },
        ]}
      />
    </div>
  );
}
