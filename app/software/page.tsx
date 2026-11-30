import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Sources } from "@/components/PageHero";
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
        <h1>From the chip to the report.</h1>
        <p className="lede">PC tools are Go 1.27.4. The device firmware is C. Click a box.</p>
      </header>
      <ArchSketch />
      <div className="mt-12">
        <SdPackets />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Evidence files, licence checks, boot chain</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            A collection folder holds system.json, live/ only when collectLive() ran, artifacts/, manifest.csv,
            SEAL.sha256, case.json, and DEVICE-SEAL.json when a device signed. Boot mode sets Live to false, so
            the live files are not created. The note stored instead is “Live data not collected: the disk was not
            the running system (-root)”.
          </p>
          <p>
            Release builds check an Ed25519 licence. Existing collections still open after expiry. Importing new
            ones needs a valid licence. boot/fetch-ubuntu.sh checks InRelease with gpgv, Packages.gz against
            InRelease, and each .deb against Packages. Nothing from those packages is modified. The program is
            AGPL-3.0-or-later, copyright © 2026 Kritarth Agrawal.
          </p>
        </div>
      </details>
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
