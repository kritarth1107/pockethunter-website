import { BuildGuide } from "@/components/BuildGuide";
import { JsonLd } from "@/components/JsonLd";
import { More } from "@/components/More";
import { Breadcrumbs, PageHero, Sources } from "@/components/PageHero";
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
    totalTime: undefined,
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
    <div className="wrap prose">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              ...howTo("Build a PocketHunter development board", DEV_STEPS),
              url: `${SITE}/build/`,
            },
            howTo("Provision a production PocketHunter device", PROD_STEPS),
          ],
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Build" }]} />
      <PageHero
        kicker="PH-DOC / 04"
        title="Build the device the repository describes."
        lede="Development flash, or production eFuses that cannot be cleared."
      />
      <div className="bento cols-2 mb-6">
        {[
          ["Development", "Software key in NVS. Nothing burned."],
          ["Production", "eFuse ECDSA. First boot burns fuses."],
          ["USB enumeration", "Still unverified on real OSes."],
          ["SD at 40 MHz", "Still unverified with the board pull-ups."],
          ["OLED address", "Still unverified on a real panel."],
          ["eFuse on v3.x", "Provisioning dry-ran on virtual eFuses only."],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="text-sm font-medium text-white">{t}</p>
            <p className="mt-1 text-xs text-zinc-500">{d}</p>
          </div>
        ))}
      </div>
      <BuildGuide />
      <h2>What “done” does not mean</h2>
      <More summary="The firmware README’s unverified list">
        <p>
          The firmware README&apos;s unverified list is still open: High-Speed enumeration on Windows, macOS and
          Linux, UEFI boot from partition 1 on real PCs, SD bring-up at 4-bit 40 MHz with the board&apos;s 51 kΩ
          pull-ups, OLED contrast and address, eFuse signing on real v3.x silicon, and the provisioning script
          against a real chip (only a dry-run on virtual eFuses was run). Passing <code>make -C firmware/test</code>{" "}
          does not close that list.
        </p>
        <p>
          Officer steps — boot menu keys, START-HERE, the analyzer — are on{" "}
          <a href="/getting-started/">Getting started</a>, not in this provisioning sequence. Checkboxes on this
          page stay in this browser only.
        </p>
      </More>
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
