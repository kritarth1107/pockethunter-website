import { BuildGuide } from "@/components/BuildGuide";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Sources } from "@/components/PageHero";
import { FuseFlow } from "@/components/visual/FuseFlow";
import { FlashBar } from "@/components/visual/ProportionBar";
import { DEV_STEPS, PROD_STEPS } from "@/lib/build-steps";
import { pageMeta, SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Build and provision a collector device",
  description:
    "Build the ESP32-P4 firmware, wire the OLED, flash a development board, lay out the microSD card, and — only when you mean it — burn the production eFuses.",
  path: "/build/",
});

function howTo(name: string, steps: { title: string; body: string }[]) {
  return {
    "@type": "HowTo",
    name,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  };
}

export default function BuildPage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { ...howTo("Build a PocketHunter development board", DEV_STEPS), url: `${SITE}/build/` },
            howTo("Provision a production PocketHunter device", PROD_STEPS),
          ],
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Build" }]} />
      <header className="page-hero">
        <p className="kicker">Build</p>
        <h1>Flash, or burn.</h1>
        <p className="lede">
          A development key lives in NVS and can be replaced. A release image burns fuses that cannot be cleared.
          The checklist under the pictures is the procedure from the firmware README.
        </p>
      </header>

      <FeatureRow
        eyebrow="Production"
        title="First boot of a release image is the point of no return."
        visual={<FuseFlow />}
      >
        <p>
          Secure Boot v2 (RSA-3072), flash encryption (XTS-AES-128, key born on the chip), NVS encryption,
          Secure Download Mode, and JTAG not allowed are the release sdkconfig. The ECDSA P-256 key is only
          available on ESP32-P4 revision v3.0 or later. A v1.x chip needs sdkconfig.defaults.p4rev1 and can only
          hold a development key.
        </p>
        <p>
          Factory mode must never ship. keysrc=efuse is what a release analyzer accepts. keysrc=dev is rejected
          for casework. The provisioning script has only been dry-run on virtual eFuses. It has not been run
          against a real chip.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="Where the image sits"
        title="474,176 bytes, inside a 3 MB slot, on a 16 MB flash."
        visual={<FlashBar />}
      >
        <p>
          That byte count is the documented build of pockethunter.bin. It is not a measurement taken from a
          board. The gold segment is the running app slot. The unused tail of the W25Q128JV is still there, and
          it is not where evidence is stored. Evidence goes on the microSD card.
        </p>
        <p>
          Passing <code>make -C firmware/test</code> does not close the open list: High-Speed enumeration, UEFI
          boot from partition 1 on real PCs, SD at 4-bit 40 MHz with the board’s 51 kΩ pull-ups, OLED contrast
          and address, and eFuse signing on real v3.x silicon.
        </p>
      </FeatureRow>

      <div className="border-t border-white/10 pt-10">
        <p className="kicker">The procedure</p>
        <h2>Development board first. Production only when you mean it.</h2>
        <p className="lede mb-6">
          These are the build, flash and card steps from the firmware README. A host test passing is not the
          same as a board bring-up.
        </p>
        <BuildGuide />
      </div>

      <Sources
        files={[
          { path: "firmware/README.md", note: "Docker build, flash, OLED wiring, card tool" },
          { path: "firmware/tools/PROVISIONING.md", note: "Release image and eFuse order" },
          { path: "docs/LICENSING.md", note: "Issuing a device licence" },
        ]}
      />
    </div>
  );
}
