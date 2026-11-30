import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { SequenceStrip } from "@/components/visual/RouteMap";
import { Storyboard } from "@/components/visual/Storyboard";
import { pageMeta, SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "How PocketHunter works",
  description:
    "Boot mode and live mode, from the UEFI chain or START-HERE through hashing, the device seal, and the analyzer reports.",
  path: "/how-it-works/",
});

export default function HowPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "How PocketHunter works",
          url: `${SITE}/how-it-works/`,
          description: "How the PocketHunter collector device, boot mode, live mode and analyzer fit together.",
        }}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "How it works" }]} />
        <header className="page-hero">
          <h1>Watch one collection.</h1>
          <p className="lede">Scroll the scene. The picture moves from the plug to the report.</p>
        </header>
      </div>
      <Storyboard />
      <div className="wrap">
        <SequenceStrip />
        <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
          <summary className="cursor-pointer text-zinc-500">Boot mode, live mode, and the seal</summary>
          <div className="prose mt-4 space-y-3">
            <p>
              Boot mode: the PC starts from the device, its own Windows or Linux never runs, disks are opened
              read-only, and Secure Boot stays on through a Microsoft-signed shim, Canonical-signed GRUB, and a
              signed kernel. Live mode: the PC is already unlocked. Windows uses START-HERE.exe. Linux uses one
              command. Live mode can see programs, connections, the clipboard, and volumes that are already open.
            </p>
            <p>
              SEAL.sha256 lists the SHA-256 of manifest.csv and case.json. The device signs SHA-256 of an ASCII
              message, PH1|seal|ID|counter|seal|time|label, where seal is the hex SHA-256 of that file. The host
              supplies the time. The counter increases by one and does not wrap. The signature does not prove the
              suspect PC was honest.
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
