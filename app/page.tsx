import Link from "next/link";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { AnimatedList } from "@/components/ui/animated-list";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { MagicCard } from "@/components/ui/magic-card";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Ripple } from "@/components/ui/ripple";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { OrbitDevice } from "@/components/visual/OrbitDevice";
import { OrbitFinds } from "@/components/visual/OrbitFinds";
import { DiskBar } from "@/components/visual/ProportionBar";
import { Storyboard } from "@/components/visual/Storyboard";
import { AUTHOR, AUTHOR_URL, REPO, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "PocketHunter — cryptocurrency forensics for Windows, Linux and Android",
  description:
    "A USB device that collects cryptocurrency evidence from a Windows or Linux PC, or an Android phone, without installing software. An analyzer checks the copies later.",
  path: "/",
  absoluteTitle: true,
});

const STRIP = [
  "Seed phrases",
  "Wallet files",
  "Browser extensions",
  "Exchange sites",
  "Hardware-wallet traces",
  "Chat databases",
  "Remote-access tools",
  "Android shared storage",
];

const FINDS: [string, string, string][] = [
  ["Seed phrases", "BIP-39 and Electrum", "BIP-39 phrases whose checksum passes, 12 to 24 words, and Electrum seeds. Numbered lists and phrases broken across lines are included."],
  ["Photos", "Copied now, read later", "The collector copies photos, screenshots and scanned PDFs. Tesseract, installed on the investigator’s PC, reads the text. The BIP-39 checksum can fill in a word the OCR got wrong."],
  ["Addresses", "Checksum per chain", "Bitcoin legacy, SegWit and Taproot; Ethereum and other EVM addresses checked with EIP-55; TRON, Litecoin, Dogecoin, Dash, Zcash, XRP, Monero, Cosmos-family, Cardano and others. Each uses its own checksum."],
  ["Wallets and keys", "Files and key formats", "WIF and hex private keys, xprv and xpub, Ethereum keystores, MetaMask-style vaults, wallet.dat, and about 40 desktop wallets and wallet command-line tools."],
  ["Browser wallets", "Extension IDs", "More than 380 Chrome extension IDs, 27 Edge and 51 Firefox, including IDs later removed from the store. The search covers 30-plus Chromium and Firefox-family browsers, including Tor Browser."],
  ["Browser traces", "History and logins", "History, downloads, saved logins, cookies, bookmarks, form entries, open tabs, the site-icon cache, typed text and exchange-site storage."],
  ["Hardware wallets", "Traces, not the device", "Ledger, Trezor and KeepKey traces left in the registry, setupapi.dev.log, event logs, and the Linux kernel journal."],
  ["Chats and remote tools", "Apps and configs", "Telegram, Discord, Signal, WhatsApp, Viber and Thunderbird. AnyDesk, TeamViewer, RustDesk, UltraViewer, RDP, SSH, FileZilla, PuTTY and WinSCP. VPN and Tor configs. Saved and nearby Wi-Fi."],
  ["Android over USB", "ADB, no app installed", "With ADB, without root and without installing an app on the phone: identity, accounts, apps, usage, notifications, SMS where the phone allows it, Wi-Fi, logs, and photos from shared storage."],
];

export default function HomePage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "PocketHunter",
          applicationCategory: "SecurityApplication",
          operatingSystem: "Windows, Linux, Android",
          license: "https://www.gnu.org/licenses/agpl-3.0.html",
          url: SITE,
          codeRepository: REPO,
          softwareVersion: "beta",
          description:
            "Cryptocurrency forensics for Windows, Linux and Android. A USB collector device, a collector that installs nothing, and an analyzer.",
          author: { "@type": "Person", name: AUTHOR, url: AUTHOR_URL },
          isAccessibleForFree: true,
        }}
      />

      <section className="relative overflow-hidden px-6 pb-6 pt-24 lg:pt-28">
        <DotPattern className="opacity-60" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-balance">Collect cryptocurrency evidence from USB.</h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-zinc-400">
            Nothing is installed. This firmware has not been run on the board yet.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-500">
            Plug in. The collector copies evidence and installs nothing. The report is made later, on another computer.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ShimmerButton href="/how-it-works/">How it works</ShimmerButton>
            <Link href="/hardware/" className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-medium text-white hover:bg-white/5">
              The hardware
            </Link>
          </div>
        </div>
        <div className="relative mx-auto mt-2 max-w-3xl">
          <Ripple />
          <div className="relative overflow-hidden rounded-2xl">
            <BorderBeam />
            <OrbitDevice />
          </div>
        </div>
      </section>

      <div className="border-y border-white/10 py-4">
        <Marquee>
          {STRIP.map((item) => (
            <span key={item} className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="stat-row">
        {[
          [529, "host checks in the firmware test suite"],
          [16, "MB of SPI flash, a W25Q128JV"],
          [128, "by 64 pixels on the SSD1306"],
          [4, "GiB default size of PH-SYSTEM"],
        ].map(([value, caption]) => (
          <div key={String(caption)}>
            <p className="text-4xl font-semibold tracking-tight text-white">
              <NumberTicker value={Number(value)} />
            </p>
            <p className="mt-2 text-sm leading-snug text-zinc-500">{caption}</p>
          </div>
        ))}
      </div>

      <div className="wrap !pb-0">
        <FeatureRow
          eyebrow="What PocketHunter is"
          title="A collector on the USB device. An analyzer on another PC."
          visual={
            <BlurFade>
              <AnimatedList
                items={[
                  { title: "Starts from USB", text: "The collector is not installed on the seized PC." },
                  { title: "Hashes each copy", text: "SHA-256 goes in manifest.csv, so a later change shows." },
                  { title: "Signs on the chip", text: "A production key sits in eFuse. Software cannot read it back." },
                  { title: "Reports elsewhere", text: "The analyzer stays offline. It does not look up balances." },
                ]}
              />
            </BlurFade>
          }
        >
          <p>
            Plug the PocketHunter device into a Windows or Linux PC, or collect an Android phone over USB.
            The program on the device copies cryptocurrency evidence and installs nothing. You read it later,
            on a different computer, after the hashes and the device signature have been checked.
          </p>
          <p>
            A seized PC is evidence. Installing forensic software on it changes it. PocketHunter’s collector
            starts from the USB device instead, copies what it finds onto the evidence partition, and can sign
            that finished folder with a key that, on a production chip, software cannot read back.
          </p>
          <ul>
            <li>Boot mode is amd64 UEFI. The PC’s own system does not start.</li>
            <li>Live mode runs on a PC that is already unlocked.</li>
            <li>macOS is not supported. Live collection on Macs is planned.</li>
          </ul>
        </FeatureRow>

        <FeatureRow
          flip
          eyebrow="One collection"
          title="Plug in, copy, hash, sign, then report."
          visual={<Storyboard />}
        >
          <p>
            Boot mode starts the PC from the device. Secure Boot stays on through a Microsoft-signed shim,
            Canonical-signed GRUB and a signed kernel. Disks are marked read-only. File-system journals are not
            replayed. Registry hive transaction logs are copied and replayed later by the analyzer, on a temporary copy.
          </p>
          <p>
            Live mode is the other path: Windows uses START-HERE.exe, Linux uses one command. It can see programs,
            connections, the clipboard, and volumes that are already open. Live mode’s DONE text is “Remove device”.
            Boot mode sends “DONE - remove device”, waits eight seconds, and powers the PC off.
          </p>
          <p>Scroll the scenes. Each caption says what that step writes, and what it does not prove.</p>
        </FeatureRow>

        <FeatureRow
          eyebrow="What it looks for"
          title="Seeds, wallets, browser traces, chats, and a phone."
          visual={<OrbitFinds />}
        >
          <p>
            The collector is built for cryptocurrency evidence and the traces around it. Encrypted wallets and
            chats are copied as they are. They are not decrypted. The analyzer does not look up balances or
            transactions. An OFAC check uses a file bundled with the program.
          </p>
          <p>
            Android collection uses ADB, without root and without installing an app. App-private data needs root
            and is not collected. That path was tested against a simulated phone.
          </p>
        </FeatureRow>

        <section className="border-t border-white/10 py-14">
          <p className="kicker">From the project README</p>
          <h2>What a collection can hold.</h2>
          <p className="lede mb-6">Each card is a class of evidence named in the repository, not a promise that every machine has it.</p>
          <div className="magic-grid cols-3">
            {FINDS.map(([title, line, text]) => (
              <MagicCard key={title}>
                <h3>{title}</h3>
                <p className="mt-1 text-sm text-zinc-500">{line}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{text}</p>
              </MagicCard>
            ))}
          </div>
        </section>

        <FeatureRow
          flip
          eyebrow="Where the copies go"
          title="One card. The evidence region is the part that accepts writes."
          visual={<DiskBar />}
        >
          <p>
            The whole microSD is one USB disk. The disk is reported writable. Writes that touch the MBR, the gap,
            or PH-SYSTEM are refused with DATA PROTECT unless UNLOCK was accepted. PH-EVIDENCE is exFAT, and
            Cases/ is written there.
          </p>
          <p>
            The default system partition is 4 GiB. A card smaller than that plus 64 MiB is refused. The 128 GB
            size in the firmware README is an example, not a requirement. Hover a segment to read what it holds.
          </p>
        </FeatureRow>

        <section className="grid gap-8 border-t border-white/10 py-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="kicker">Limits, from the README</p>
            <h2>What this version does not do.</h2>
            <div className="magic-grid cols-2 mt-5">
              {[
                ["Not on a real Windows PC yet", "Tested on simulated disks, Secure Boot VMs, and one real Ubuntu PC."],
                ["Firmware not run on the board", "It compiles. Host tests pass. An eFuse key needs ESP32-P4 revision v3.0 or later."],
                ["No decryption", "Encrypted wallets and chats are copied as they are."],
                ["No macOS", "Boot mode is amd64 UEFI. Live mode on Macs is planned. Apple blocks external boot by default."],
                ["No Android app-private data", "That needs root. The phone path was tested against a simulated phone."],
                ["No balance lookup", "The OFAC check uses a file bundled with the program."],
              ].map(([title, line]) => (
                <MagicCard key={title}>
                  <p className="text-sm font-medium text-white">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{line}</p>
                </MagicCard>
              ))}
            </div>
          </div>
          <aside className="lawful h-fit">
            <strong>Lawful use. </strong>
            PocketHunter is for law-enforcement agencies, forensic examiners, and owners examining their own
            devices, under proper legal authority. Collecting data from a computer you are not allowed to
            examine may be illegal.
            <p className="mt-4 text-sm">
              <Link href="/faq/" className="underline decoration-white/30 underline-offset-4">FAQ</Link>
              {" · "}
              <Link href="/getting-started/" className="underline decoration-white/30 underline-offset-4">Getting started</Link>
              {" · "}
              <a href={REPO} className="underline decoration-white/30 underline-offset-4">Source</a>
              {" · "}
              <a href={AUTHOR_URL} className="underline decoration-white/30 underline-offset-4">{AUTHOR}</a>
            </p>
          </aside>
        </section>
      </div>
    </div>
  );
}
