import { BuildGuide } from "@/components/BuildGuide";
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
        <h1>Flash, or burn.</h1>
        <p className="lede">A development key lives in NVS. A release image burns fuses that cannot be cleared.</p>
      </header>
      <FuseFlow />
      <div className="mt-12">
        <FlashBar />
      </div>
      <div className="mt-12">
        <BuildGuide />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">What a passing test does not close</summary>
        <p className="mt-3">
          Still unverified on real hardware: High-Speed enumeration, UEFI boot from partition 1 on real PCs,
          SD at 4-bit 40 MHz with the board’s 51 kΩ pull-ups, OLED contrast and address, eFuse signing on real
          v3.x silicon, and the provisioning script against a real chip. Only a dry-run on virtual eFuses was run.
          Passing make -C firmware/test does not close that list.
        </p>
      </details>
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
