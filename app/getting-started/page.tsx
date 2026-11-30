import { CopyBlock } from "@/components/CopyBlock";
import { FeatureRow } from "@/components/FeatureRow";
import { Breadcrumbs, Sources } from "@/components/PageHero";
import { MagicCard } from "@/components/ui/magic-card";
import { RouteMap } from "@/components/visual/RouteMap";
import { StepFilm } from "@/components/visual/StepFilm";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Getting started",
  description:
    "Download PocketHunter, collect in boot mode or live mode, use a pen drive or boot stick, analyse a case, and build the Go tools from source.",
  path: "/getting-started/",
});

const RELEASES = [
  ["PocketHunter-Device-System-<version>.img.gz", "System partition for the collector device: boot system and START-HERE."],
  ["PocketHunter-BootStick-<version>.img.gz", "Boot system for an ordinary USB stick of 2 GB or more. Those collections are not device-signed."],
  ["PocketHunter-Firmware-ESP32P4-<version>.zip", "Device firmware."],
  ["PocketHunter-PenDrive-<version>.zip", "Windows 64/32-bit and Linux x86-64/ARM64 collectors, plus the launcher."],
  ["PocketHunter-Analyzer-Windows-<version>.zip", "Analyzer for a Windows investigator PC. No installer."],
  ["PocketHunter-Analyzer-Linux-<version>.tar.gz", "Analyzer for a Linux investigator PC."],
  ["PocketHunter-Boot-Components-<version>.txt", "Exact Ubuntu package versions in that boot system."],
  ["SHA256SUMS.txt", "Checksums for the release."],
];

export default function StartPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Getting started" }]} />
      <header className="page-hero">
        <p className="kicker">Getting started</p>
        <h1>From a release file to a report.</h1>
        <p className="lede">Step through the pictures. The commands under them are the ones in the officer sheets.</p>
      </header>

      <FeatureRow
        eyebrow="Six paths"
        title="The device, a stick, a pen drive, a phone, then the analyzer."
        visual={<StepFilm />}
      >
        <p>
          Boot mode and live mode with the device are the paths that can produce a device signature. A boot stick
          and a pen drive still hash every file, and the analyzer still checks those hashes, but they are not
          signed by the chip. Android uses ADB and installs no app.
        </p>
        <ul>
          <li>Plug the device straight into a port, not a hub.</li>
          <li>Boot menu keys named on the device sheet: Dell F12, HP F9 or Esc then F9, Lenovo F12 or the Novo button, Acer F12, Asus F8 or Esc, MSI F11, Samsung F2 or Esc, Toshiba F12.</li>
          <li>Some Secured-core PCs need “Allow Microsoft 3rd-party UEFI CA” in the BIOS.</li>
          <li>Macs, and a password-locked boot menu, cannot take the boot path.</li>
        </ul>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="Where each path ends"
        title="Every route still finishes on the investigator’s computer."
        visual={<RouteMap />}
      >
        <p>
          A locked BitLocker disk is reported in boot mode and is not readable without the key. Use live mode
          while the PC is still unlocked if you need that volume. Remove a pen drive only when the green
          COLLECTION COMPLETE line appears. On Ubuntu, eject it as well.
        </p>
        <p>
          The four on-screen pen-drive steps are: saving system details and live data, finding crypto evidence,
          copying, sealing.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Release files</p>
        <h2>Check the download before you write it.</h2>
        <div className="magic-grid cols-2 mt-6">
          {RELEASES.map(([name, use]) => (
            <MagicCard key={name}>
              <p className="font-mono text-sm text-white">{name}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{use}</p>
            </MagicCard>
          ))}
        </div>
        <div className="mt-6">
          <CopyBlock code="sha256sum -c SHA256SUMS.txt --ignore-missing" label="Check a download" />
        </div>
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Boot mode, with the device</p>
        <h2>Choose the device in the boot menu. Wait for DONE.</h2>
        <ol className="feature-body">
          <li>Plug the device straight into a USB port of the PC, not a hub.</li>
          <li>Switch the PC on, open its boot menu, and choose the PocketHunter / USB entry.</li>
          <li>Watch the device screen. When it shows DONE, remove the device. The PC switches itself off.</li>
        </ol>
        <p className="lede">
          Secure Boot stays on. A locked BitLocker disk needs live mode instead, while the PC is still unlocked.
        </p>
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Live mode, with the device</p>
        <h2>The PC is already unlocked.</h2>
        <p className="lede mb-4">On Windows, open the PH-SYSTEM drive and double-click START-HERE.exe. On Linux:</p>
        <CopyBlock code="sudo sh /media/<user>/PH-SYSTEM/collect-linux.sh" label="Linux live collection" />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Boot stick, no device</p>
        <h2>A 2 GB stick can boot. Those collections are not device-signed.</h2>
        <p className="lede mb-4">
          Write the boot-stick image to a USB stick of 2 GB or more. Copy <code>pockethunter.lic</code> to its
          PH-SYSTEM partition. Collections land in <code>Cases/</code> on PH-EVIDENCE. Grow that partition to fill
          the stick with any partition tool.
        </p>
        <CopyBlock
          code={`gunzip -c PocketHunter-BootStick-<version>.img.gz | sudo dd of=/dev/sdX bs=4M conv=fsync`}
          label="Write a boot stick. balenaEtcher is the other tool named in the README."
        />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Pen drive, live mode only</p>
        <h2>exFAT, then the launcher at the root.</h2>
        <p className="lede mb-4">Unzip the pen-drive package so these names sit at the root of the drive:</p>
        <CopyBlock
          code={`Collect.exe
Collect-32bit.exe
collect-linux.sh
collect-linux
collect-linux-arm64
Cases/`}
          label="Pen drive root"
        />
        <p className="lede mb-4">Windows: double-click Collect.exe and accept the administrator prompt. Linux:</p>
        <CopyBlock code="sh /media/<user>/<DRIVE>/collect-linux.sh" label="Linux pen drive" />
        <p className="lede mb-4">A disk that was removed from a PC that cannot be unlocked:</p>
        <CopyBlock
          code={`Collect.exe -root E:\\
sh collect-linux.sh -root /media/user/DISK`}
          label="Collect a removed disk"
        />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Android</p>
        <h2>ADB. No app on the phone.</h2>
        <p className="lede mb-4">
          Unzip Google’s SDK Platform-Tools onto the drive so <code>platform-tools</code> sits next to Collect.exe.
          On the phone, enable developer options and USB debugging, connect it, and run one of these. Tap Allow.
          App-private data is not collected. The collector is tested against a simulated phone.
        </p>
        <CopyBlock
          code={`Collect-Android.cmd
sh collect-android.sh`}
          label="Windows, then Linux"
        />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Analyze</p>
        <h2>On the investigator’s PC, after the drive comes back.</h2>
        <p className="lede mb-4">
          Put <code>pockethunter.lic</code> next to the analyzer, or in <code>Documents/PocketHunter</code>. Plug
          in the drive and start <code>PocketHunter-Analyzer.exe</code> or <code>./pockethunter-analyzer</code>.
          For photos on Ubuntu:
        </p>
        <CopyBlock code="sudo apt install tesseract-ocr" label="Tesseract on Ubuntu" />
        <p className="lede mb-4">
          On Windows the analyzer looks for the UB Mannheim build in <code>C:\Program Files\Tesseract-OCR</code>.
          You can also pass <code>-tesseract PATH</code> or place it in an <code>ocr</code> folder beside the
          program. <code>-noocr</code> turns it off. Other flags named in the analyzer sheet: <code>-edit</code>,{" "}
          <code>-from</code>, <code>-store</code>, <code>-redo</code>, <code>-license</code>, <code>-ai MODEL</code>,{" "}
          <code>-noai</code>. Reports for one address land in{" "}
          <code>Documents/PocketHunter/Cases/address-reports</code>.
        </p>
        <CopyBlock
          code={`pockethunter-analyzer -address TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE
pockethunter-analyzer -chat`}
          label="Address assistant"
        />
      </section>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Build the Go tools</p>
        <h2>Host tools first. Firmware is a separate Docker build.</h2>
        <CopyBlock
          code={`git clone https://github.com/kritarth1107/pockethunter
cd pockethunter
VERSION=dev ./scripts/build.sh
go test ./...`}
          label="Host build and tests"
        />
        <p className="lede">
          The firmware commands, and the warning about eFuses, are on the <a href="/build/">build page</a>. Refresh
          the bundled OFAC list with <code>scripts/update-ofac.sh</code>.
        </p>
      </section>

      <Sources
        files={[
          { path: "README.md", note: "Downloads, quick start, source build" },
          { path: "packaging/Device-README.txt", note: "Officer sheet for the device" },
          { path: "packaging/PenDrive-README.txt", note: "Pen drive and Android" },
          { path: "packaging/Analyzer-README.txt", note: "Analyzer flags and OCR" },
        ]}
      />
    </div>
  );
}
