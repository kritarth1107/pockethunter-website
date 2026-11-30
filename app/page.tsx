import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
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

      <section className="px-6 pb-10 pt-20 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance">Collect cryptocurrency evidence from USB.</h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-zinc-400">
            Nothing is installed. This firmware has not been run on the board yet.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/how-it-works/" className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-zinc-950">
              How it works
            </Link>
            <Link href="/hardware/" className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-medium text-white hover:bg-white/5">
              The hardware
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-4 max-w-3xl">
          <OrbitDevice />
        </div>
      </section>

      <Storyboard />

      <section className="border-t border-white/10 px-5 py-16">
        <OrbitFinds />
      </section>

      <section className="border-t border-white/10 px-5 py-16">
        <DiskBar />
      </section>

      <p className="mx-auto max-w-xl px-6 pb-10 text-center text-sm text-zinc-400">
        Lawful examinations only, under proper legal authority.{" "}
        <a className="text-zinc-200 underline decoration-white/20 underline-offset-4" href={REPO}>Source</a>
        {" · "}
        <a className="text-zinc-200 underline decoration-white/20 underline-offset-4" href={AUTHOR_URL}>{AUTHOR}</a>
      </p>

      <details className="seo-foot mx-6 mb-12 border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Full description</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            Plug the PocketHunter device into a Windows or Linux PC, or collect an Android phone over USB.
            The program on the device copies cryptocurrency evidence and installs nothing. You read it later,
            on a different computer, after the hashes and the device signature have been checked.
          </p>
          <p>
            A collection can hold BIP-39 and Electrum seeds, checksum-checked addresses, wallet files and keys,
            browser-extension wallets, browser traces, hardware-wallet traces, chats and remote-access tools,
            and an Android phone over ADB without installing an app. Encrypted wallets are copied, not decrypted.
            The analyzer does not look up balances. macOS is not supported. Boot mode is amd64 UEFI only.
          </p>
          <p>
            Live mode’s DONE text is “Remove device”. Boot mode sends “DONE - remove device”, waits eight seconds,
            and powers the PC off. The 128 GB card in the firmware README is an example, not a requirement.
          </p>
        </div>
      </details>
    </div>
  );
}
