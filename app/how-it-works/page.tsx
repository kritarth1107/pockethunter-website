import Link from "next/link";
import { CaseFiles } from "@/components/CaseFiles";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { MagicCard } from "@/components/ui/magic-card";
import { ShineBorder } from "@/components/ui/shine-border";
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
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "How PocketHunter works",
          url: `${SITE}/how-it-works/`,
          description: "How the PocketHunter collector device, boot mode, live mode and analyzer fit together.",
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "How it works" }]} />
      <header className="page-hero">
        <p className="kicker">How it works</p>
        <h1>How a collection is made.</h1>
        <p className="lede">Plug in. Copy. Hash. Sign. The pictures follow the same order as the officer sheets.</p>
      </header>

      <FeatureRow
        eyebrow="Two ways to collect"
        title="Boot the PC from the device, or run on a PC that is already open."
        visual={<Storyboard />}
      >
        <p>
          In boot mode the officer plugs the device straight in, starts the PC, and chooses it in the boot menu.
          The suspect operating system does not start. Disks are marked read-only, and file-system journals are
          not replayed. Registry hive transaction logs are copied and replayed later by the analyzer, on a
          temporary copy. Secure Boot stays on: Microsoft-signed shim, then Canonical-signed GRUB and kernel.
        </p>
        <p>
          Live mode is for a PC that is already unlocked. Windows opens PH-SYSTEM and runs START-HERE.exe. Linux
          uses one command. That path can see running programs, connections, the clipboard, and volumes that are
          already open, including BitLocker or LUKS disks that are unlocked. Memory-only data is not present in
          boot mode. Use live mode first if you need it.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="The seal"
        title="Two hashes. One signature. The suspect PC stays untrusted."
        visual={
          <ShineBorder>
            <div className="p-2">
              <SequenceStrip />
            </div>
          </ShineBorder>
        }
      >
        <p>
          <code>SEAL.sha256</code> is a file in the collection. It lists the SHA-256 of <code>manifest.csv</code> and
          of <code>case.json</code>. The device does not sign that file as raw bytes. It signs SHA-256 of a short
          ASCII message. The challenge message is <code>PH1|challenge|&lt;DEVICEID&gt;|&lt;nonce&gt;</code>. The seal
          message is <code>PH1|seal|&lt;DEVICEID&gt;|&lt;counter&gt;|&lt;seal&gt;|&lt;time&gt;|&lt;label&gt;</code>,
          where <code>seal</code> is the lower-case hex SHA-256 of the <code>SEAL.sha256</code> file.
        </p>
        <p>
          The signature comes back DER-encoded. The host supplies the time, because the device has no clock. The
          counter increases by one before each seal and before a successful unlock, and it does not wrap. The
          analyzer checks the signature against the device public key inside the vendor-signed licence. The protocol
          is explicit: this does not prove the suspect PC was honest.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Boot against live</p>
        <h2>Same folder. Different things the officer can see.</h2>
        <div className="table-wrap mt-5">
          <table>
            <caption className="sr-only">Boot mode compared with live mode</caption>
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Boot mode</th>
                <th scope="col">Live mode</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Officer&apos;s step</th>
                <td>Plug in, start the PC, choose the device in the boot menu, wait for DONE.</td>
                <td>Double-click START-HERE.exe, or one command on Linux.</td>
              </tr>
              <tr>
                <th scope="row">Suspect OS</th>
                <td>Does not start. Disks are marked read-only, and file-system journals are not replayed. Registry hive transaction logs are copied and replayed later by the analyzer, on a temporary copy.</td>
                <td>Already running. Evidence is read through that OS.</td>
              </tr>
              <tr>
                <th scope="row">Secure Boot</th>
                <td>Stays on: Microsoft-signed shim, then Canonical-signed GRUB and kernel.</td>
                <td>Not involved.</td>
              </tr>
              <tr>
                <th scope="row">Memory-only data</th>
                <td>Not present. Use live mode first if you need it.</td>
                <td>Running programs, connections, clipboard, Wi-Fi passwords.</td>
              </tr>
              <tr>
                <th scope="row">BitLocker / LUKS</th>
                <td>Reported, not readable without the key.</td>
                <td>Readable if already unlocked.</td>
              </tr>
              <tr>
                <th scope="row">Registry and logs</th>
                <td>Copied as files, including hive transaction logs, and parsed later.</td>
                <td>Read live. Full hives can be copied unless -nodeep is set.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">The folder</p>
        <h2>What is written down.</h2>
        <p className="lede mb-6">
          Each collection is a folder under <code>Cases/</code>, named with the computer name, a serial and the
          time. <code>system.json</code> holds identity. <code>live/</code> is written only when the OS was running.
          <code> artifacts/</code> holds the copied files. <code>manifest.csv</code> is every SHA-256.{" "}
          <code>SEAL.sha256</code> covers the manifest and <code>case.json</code>. With the device,{" "}
          <code>DEVICE-SEAL.json</code> holds the ECDSA P-256 signature, the counter and the device ID.
        </p>
        <CaseFiles />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Afterwards</p>
        <h2>Reports are written on the investigator’s computer.</h2>
        <p className="lede mb-6">
          The analyzer imports new collections into <code>Documents/PocketHunter/Cases</code>, checks hashes, and
          opens a browser report. Case, FIR number, officer and notes are optional. Rows for seed phrases, private
          keys and encrypted vaults are marked so an examiner sees them first.
        </p>
        <div className="magic-grid cols-3">
          {[
            ["report.html", "Browser report: findings, chain of custody, custody-transfer log, examiner declaration."],
            ["report.xlsx", "The same case as a workbook, plus REPORT.sha256 beside the set."],
            ["report.pdf", "Sections include Key Findings, Wallets & Extensions, Crypto Websites, Browser Activity, Hardware Wallets, and the rest named in the analyzer sheet."],
          ].map(([name, text]) => (
            <MagicCard key={name}>
              <p className="font-mono text-sm text-white">{name}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </MagicCard>
          ))}
        </div>
        <p className="mt-8 text-sm text-zinc-400">
          <Link href="/hardware/">Hardware behind the seal</Link>
          {" · "}
          <Link href="/software/">Software map</Link>
          {" · "}
          <Link href="/getting-started/">Commands</Link>
        </p>
      </section>
    </div>
  );
}
