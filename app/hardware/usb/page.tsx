import { ProtocolBench } from "@/components/ProtocolBench";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { UsbPackets } from "@/components/visual/PacketLane";
import { SequenceStrip } from "@/components/visual/RouteMap";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "USB composite device and PH1",
  description:
    "PocketHunter enumerates as USB 2.0 High-Speed CDC-ACM plus one mass-storage LUN, and speaks the PH1 line protocol: HELLO, INFO, CHALLENGE, SEAL, SHOW, DONE, UNLOCK, LOCK.",
  path: "/hardware/usb/",
});

export default function UsbPage() {
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/hardware/", label: "Hardware" }, { label: "USB & PH1" }]} />
      <header className="page-hero">
        <h1>Two functions, one port.</h1>
        <p className="lede">Text and disk sectors move at the same time. U5 is only for logs and flashing.</p>
      </header>
      <HardwareNav current="usb" />
      <UsbPackets />
      <div className="mt-12">
        <SequenceStrip />
      </div>
      <div className="mt-12">
        <ProtocolBench />
      </div>
      <details className="seo-foot border-t border-white/10 pt-4 text-sm text-zinc-400">
        <summary className="cursor-pointer text-zinc-500">Sockets, IDs, and line rules</summary>
        <div className="prose mt-4 space-y-3">
          <p>
            Schematic U8 is USB0 pins 49 and 50, the High-Speed PHY, VBUS straight to VCC_5V. Schematic U5 is
            GPIO25 and GPIO24, VBUS through a 1.5 A PTC on that connector only. Which socket is silk-screened
            HIGH-SPEED USB OTG is unverified. TinyUSB on rhport 1. VID/PID default to 0x1209/0x0001, a pid.codes
            test ID. Product string PocketHunter Collector. Firmware version in this tree is 1.0.0.
          </p>
          <p>
            A command is one ASCII line, at most 300 bytes. The device answers exactly one OK or ERR line.
            nonce and seal are 64 lower-case hex characters. UNLOCK is a 128-hex Ed25519 signature checked with
            the vendor key from license/public.key. A token works once because the counter moves first.
          </p>
        </div>
      </details>
      <Sources
        files={[
          { path: "docs/DEVICE-PROTOCOL.md", note: "Identity, commands, signed messages" },
          { path: "firmware/README.md", note: "Sockets, TinyUSB, line parser" },
          { path: "firmware/main/usb/tusb_config.h", note: "CDC, MSC buffers, rhport 1" },
          { path: "firmware/main/ph_version.h", note: "Firmware version 1.0.0" },
        ]}
      />
    </div>
  );
}
