import Link from "next/link";
import { DataFlow } from "@/components/DataFlow";
import { JsonLd } from "@/components/JsonLd";
import { Scrolly } from "@/components/Scrolly";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Terminal } from "@/components/ui/terminal";
import { TextAnimate } from "@/components/ui/text-animate";
import { HOME_STEPS } from "@/lib/story";
import { AUTHOR, AUTHOR_URL, REPO, SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "PocketHunter — cryptocurrency forensics for Windows, Linux and Android",
  description:
    "A USB device that collects cryptocurrency evidence from a Windows or Linux PC, or an Android phone, without installing software. An analyzer checks the copies later.",
  path: "/",
  absoluteTitle: true,
});

const FINDS = [
  ["Seed phrases", "BIP-39 phrases whose checksum passes, 12 to 24 words, and Electrum seeds. Numbered lists and phrases broken across lines are included."],
  ["Photos, during analysis", "The collector copies photos, screenshots and scanned PDFs. Tesseract, installed on the investigator’s PC, reads the text. The BIP-39 checksum can fill in a word the OCR got wrong."],
  ["Addresses", "Bitcoin legacy, SegWit and Taproot; Ethereum and other EVM addresses checked with EIP-55; TRON, Litecoin, Dogecoin, Dash, Zcash, XRP, Monero, Cosmos-family, Cardano and others. Each uses its own checksum."],
  ["Wallets and keys", "WIF and hex private keys, xprv and xpub, Ethereum keystores, MetaMask-style vaults, wallet.dat, and about 40 desktop wallets and wallet command-line tools."],
  ["Browser wallets", "More than 380 Chrome extension IDs, 27 Edge and 51 Firefox, including IDs later removed from the store. The search covers 30-plus Chromium and Firefox-family browsers, including Tor Browser."],
  ["Browser traces", "History, downloads, saved logins, cookies, bookmarks, form entries, open tabs, the site-icon cache, typed text and exchange-site storage."],
  ["Hardware wallets", "Ledger, Trezor and KeepKey traces left in the registry, setupapi.dev.log, event logs, and the Linux kernel journal."],
  ["Chats and remote access", "Telegram, Discord, Signal, WhatsApp, Viber and Thunderbird. AnyDesk, TeamViewer, RustDesk, UltraViewer, RDP, SSH, FileZilla, PuTTY and WinSCP. VPN and Tor configs. Saved and nearby Wi-Fi."],
  ["Android, over USB", "With ADB, without root and without installing an app on the phone: identity, accounts, apps, usage, notifications, SMS where the phone allows it, Wi-Fi, logs, and photos from shared storage."],
];

const STRIP = [
  "Seed phrases",
  "Wallet files",
  "Browser extensions",
  "Exchange sites",
  "Hardware-wallet traces",
  "Chat databases",
  "Remote-access tools",
  "Android shared storage",
  "Registry and event logs",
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

      <section className="relative grid grid-cols-1 items-center gap-10 overflow-hidden border-b border-white/10 px-5 py-16 lg:grid-cols-2 lg:px-12 lg:py-24">
        <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative min-w-0">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300">
            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-950">Beta</span>
            AGPL-3.0 · firmware not yet run on the board
          </p>
          <h1 className="max-w-[16ch] text-balance">
            <TextAnimate text="Cryptocurrency forensics that stays on the USB device." />
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Plug the PocketHunter device into a Windows or Linux PC, or collect an Android phone over USB.
            The program on the device copies cryptocurrency evidence and installs nothing. You read it later,
            on a different computer, after the hashes and the device signature have been checked.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/how-it-works/" className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-950">
              How a collection works
            </Link>
            <Link href="/hardware/" className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-medium text-white hover:bg-white/5">
              The hardware
            </Link>
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Source and releases: <a className="text-zinc-300 underline decoration-white/20 underline-offset-4" href={REPO}>kritarth1107/pockethunter</a>
          </p>
        </div>
        <BlurFade className="relative min-w-0">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
            <BorderBeam />
            <Terminal
              title="control port · PH1"
              lines={[
                { kind: "note", text: "Example ID from DEVICE-PROTOCOL.md. Firmware in this tree is 1.0.0." },
                { kind: "in", text: "HELLO" },
                { kind: "out", text: "OK POCKETHUNTER 1.0.0 3F9A0C11D2E4B758" },
                { kind: "in", text: "INFO" },
                { kind: "out", text: "OK id=3F9A0C11D2E4B758 keysrc=efuse sys=8390656 sysrw=0 fw=1.0.0" },
                { kind: "in", text: "SHOW 40 Copying 12/40 files" },
                { kind: "out", text: "OK" },
                { kind: "in", text: "DONE Remove device" },
                { kind: "out", text: "OK" },
              ]}
            />
          </div>
        </BlurFade>
      </section>

      <div className="border-b border-white/10 py-4">
        <Marquee>
          {STRIP.map((item) => (
            <span key={item} className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      <section className="grid border-b border-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["529", "host checks in the firmware test suite", 529, ""],
          ["16", "MB of SPI flash on the board, a W25Q128JV", 16, ""],
          ["128", "by 64 pixels on the SSD1306 status screen", 128, ""],
          ["4", "GiB default size of the PH-SYSTEM partition", 4, ""],
        ].map(([label, caption, value]) => (
          <div key={String(caption)} className="border-b border-white/10 px-6 py-8 sm:border-r lg:border-b-0 last:border-r-0">
            <p className="text-4xl font-semibold tracking-tight text-white">
              <NumberTicker value={Number(value)} />
            </p>
            <p className="mt-2 text-sm leading-snug text-zinc-500">{caption}</p>
            <span className="sr-only">{label}</span>
          </div>
        ))}
      </section>

      <section className="border-b border-white/10 px-5 py-16 lg:px-12 lg:py-24">
        <BlurFade>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Why it exists</p>
          <h2 className="mt-3 max-w-[20ch] text-3xl sm:text-4xl">Install nothing on the computer you are examining.</h2>
          <div className="mt-6 grid gap-8 text-[15px] leading-relaxed text-zinc-400 lg:grid-cols-2">
            <p>
              A seized PC is evidence. Installing forensic software on it changes it. PocketHunter’s collector
              starts from the USB device instead. It searches for wallet files, seed phrases, addresses and the
              traces around them, copies what it finds onto the evidence partition, and hashes each file so a
              later change can be seen.
            </p>
            <p>
              The device can sign that finished folder with a key that, on a production chip, software cannot
              read back. The analyzer runs afterwards on the investigator’s computer. It checks the signature
              and every hash, then writes the reports. It does not send the evidence to the internet. Balances
              and transactions are not looked up.
            </p>
          </div>
        </BlurFade>
      </section>

      <section className="border-b border-white/10 px-5 py-16 lg:px-12 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Three programs, one collection</p>
        <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">Device, then collector, then analyzer.</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          The device does not decide what is relevant. The collector does not write the report. The analyzer
          does not run on the suspect PC.
        </p>
        <div className="mt-10">
          <DataFlow />
        </div>
      </section>

      <section className="border-b border-white/10 px-5 py-16 lg:px-12 lg:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Follow one collection</p>
        <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">The screen changes as the work moves.</h2>
        <p className="mt-3 mb-8 max-w-2xl text-zinc-400">
          Scroll. The diagram keeps the step in view. Progress text on the screen is what the collector sends
          with SHOW. “Remove device” is the live collector’s DONE text. Boot mode sends “DONE - remove device”.
        </p>
        <Scrolly steps={HOME_STEPS} label="Collection" />
      </section>

      <section className="border-b border-white/10 px-5 py-16 lg:px-12 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">From the project README</p>
        <h2 className="mt-3 text-3xl sm:text-4xl">What a collection can hold.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FINDS.map(([title, text]) => (
            <article key={title} className="rounded-xl border border-white/10 p-4">
              <h3>{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-white/10 px-5 py-16 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Limits, from the README</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">What this version does not do.</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-400">
              <li>Tested on simulated Windows and Ubuntu disks, in virtual PCs with Secure Boot, and on one real Ubuntu PC. Not yet validated on a real Windows PC.</li>
              <li>The firmware compiles and the host tests pass. It has not been run on the board. The eFuse signing key needs ESP32-P4 revision v3.0 or later.</li>
              <li>Encrypted wallets, keystores and chat databases are copied, not decrypted.</li>
              <li>macOS is not supported. Boot mode is amd64 UEFI only. Apple blocks external boot by default, and live mode on Macs is described as planned.</li>
              <li>Android app-private data needs root and is not collected. The Android collector is tested against a simulated phone.</li>
              <li>The address assistant does not look up balances or transactions. The OFAC list it checks is a file bundled with the program.</li>
            </ul>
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
              <a href={AUTHOR_URL} className="underline decoration-white/30 underline-offset-4">kritarthagrawal.com</a>
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
