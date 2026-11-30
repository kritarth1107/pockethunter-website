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
        <h1>Flash, then the key.</h1>
        <p className="lede">DFR1172. Schematic V1.0, 2025-04-10. No custom PCB in this repository.</p>
      </header>
      <HardwareNav current="board" />
      <FlashBar />
      <div className="mt-12">
        <FuseFlow />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Chip revision, key source, counter</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            Toolchain in the docs: ESP-IDF v5.5.6, GCC 14.2.0, mbedTLS 3.6.7, esptool 4.12.0. The eFuse ECDSA
            path needs ESP32-P4 revision v3.0 or later. On v1.x the firmware can only use a development key, and
            it needs sdkconfig.defaults.p4rev1. DFRobot does not state the revision fitted.
          </p>
          <p>
            keysrc=efuse is the key release analyzers accept. keysrc=dev is an NVS software key and is rejected
            for casework. The device ID is the first 8 bytes of SHA-256 of the uncompressed public key. The
            protocol example is 3F9A0C11D2E4B758. The counter is 32 bits in NVS, increments before SEAL and
            UNLOCK, and does not wrap. A release build can burn the marker PHC1 into eFuse BLOCK3.
          </p>
        </div>
      </details>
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
