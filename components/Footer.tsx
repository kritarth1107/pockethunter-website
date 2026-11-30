import Link from "next/link";
import { AUTHOR, AUTHOR_URL, REPO, SECURITY_EMAIL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl border-x border-t border-white/10">
      <div className="grid w-full gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2">
            <img src="/brand/icon.png" alt="" width={20} height={20} className="mark size-5" />
            <span className="font-semibold tracking-tight">PocketHunter</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Cryptocurrency forensics for Windows, Linux and Android. The collector runs from a USB device and
            installs nothing on the machine being examined. Free software, GNU AGPL-3.0. Copyright © 2026 {AUTHOR}.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            The device firmware compiles and its host tests pass. It has not been run on the board yet.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium text-white">Product</p>
          <ul className="mt-3 space-y-2 text-zinc-400">
            <li><Link href="/how-it-works/" className="hover:text-white">How it works</Link></li>
            <li><Link href="/hardware/" className="hover:text-white">Hardware</Link></li>
            <li><Link href="/build/" className="hover:text-white">Build guide</Link></li>
            <li><Link href="/software/" className="hover:text-white">Software</Link></li>
            <li><Link href="/getting-started/" className="hover:text-white">Getting started</Link></li>
            <li><Link href="/faq/" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-medium text-white">Source</p>
          <ul className="mt-3 space-y-2 text-zinc-400">
            <li><a className="hover:text-white" href={REPO}>github.com/kritarth1107/pockethunter</a></li>
            <li><a className="hover:text-white" href={AUTHOR_URL}>{AUTHOR}</a></li>
            <li><a className="hover:text-white" href={`mailto:${SECURITY_EMAIL}`}>Security: {SECURITY_EMAIL}</a></li>
          </ul>
          <p className="mt-4 text-zinc-500">Lawful examinations, under proper legal authority.</p>
        </div>
      </div>
    </footer>
  );
}
