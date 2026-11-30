import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Sources } from "@/components/PageHero";
import { MagicCard } from "@/components/ui/magic-card";
import { ArchSketch } from "@/components/visual/ArchSketch";
import { SdPackets } from "@/components/visual/PacketLane";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Software architecture",
  description:
    "How PocketHunter's Go collector, boot system, PH1 device package, detect and targets tables, and analyzer fit together, including the evidence files they write.",
  path: "/software/",
});

export default function SoftwarePage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "PocketHunter software architecture",
          programmingLanguage: "Go",
          about: "ESP32-P4 firmware and Go collector, analyzer and boot system",
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Software" }]} />
      <header className="page-hero">
        <p className="kicker">Software</p>
        <h1>From the chip to the report.</h1>
        <p className="lede">
          PC tools are Go 1.27.4 and need no C compiler. The device firmware is C. Click a box to read what that
          piece is responsible for.
        </p>
      </header>

      <FeatureRow
        eyebrow="The path"
        title="Firmware guards the card. The collector writes the case. The analyzer checks it."
        visual={<ArchSketch />}
      >
        <p>
          A collection folder holds <code>system.json</code>, <code>live/</code> only when collectLive() ran,{" "}
          <code>artifacts/</code>, <code>manifest.csv</code>, <code>SEAL.sha256</code>, <code>case.json</code>, and{" "}
          <code>DEVICE-SEAL.json</code> when a device signed. Boot mode sets Live to false, so the live files are
          not created. The note stored instead is “Live data not collected: the disk was not the running system
          (-root)”.
        </p>
        <p>
          <code>case.json</code> is the collection record: host, version, OS, times, the live flag, counts, locked
          paths, notes, the device id or the pen-drive serial, and the licence check. The collector version in
          source defaults to 0.4.0-dev. The firmware in this tree reports 1.0.0.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="What may be written"
        title="The card accepts a case. It does not accept a rewrite of its front."
        visual={<SdPackets />}
      >
        <p>
          Release builds check an Ed25519 licence. A licence on a release build lasts 36 months. Existing
          collections still open after expiry. Importing new ones needs a valid licence. Source builds that are
          not compiled with ENFORCE_LICENSE=1 do not check.
        </p>
        <p>
          <code>boot/fetch-ubuntu.sh</code> checks InRelease with gpgv, Packages.gz against InRelease, and each
          .deb against Packages. Nothing from those packages is modified. The program is AGPL-3.0-or-later,
          copyright © 2026 Kritarth Agrawal.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Boot chain</p>
        <h2>Four signatures, then the collector.</h2>
        <div className="magic-grid cols-2 mt-6">
          {[
            ["shim 15.8", "Microsoft-signed. Secure Boot stays on. The PC’s own OS is not what starts."],
            ["GRUB", "Canonical-signed. It hands off to the signed kernel."],
            ["kernel", "Signed. The initrd holds a static phboot."],
            ["phboot", "The collector in the initrd. It does not replay file-system journals at mount."],
          ].map(([title, text]) => (
            <MagicCard key={title}>
              <h3>{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </MagicCard>
          ))}
        </div>
      </section>

      <Sources
        files={[
          { path: "README.md", note: "Repository layout and evidence files" },
          { path: "docs/LICENSING.md", note: "Which component checks which rule" },
          { path: "docs/BOOT.md", note: "Signed boot chain" },
        ]}
      />
    </div>
  );
}
