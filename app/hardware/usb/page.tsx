import { FeatureRow } from "@/components/FeatureRow";
import { ProtocolBench } from "@/components/ProtocolBench";
import { Breadcrumbs, HardwareNav, Sources } from "@/components/PageHero";
import { BorderBeam } from "@/components/ui/border-beam";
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
        <p className="kicker">USB and PH1</p>
        <h1>Two functions, one port.</h1>
        <p className="lede">Text and disk sectors move at the same time. U5 is only for logs and flashing.</p>
      </header>
      <HardwareNav current="usb" />

      <FeatureRow
        eyebrow="Enumeration"
        title="A text port and one disk, on the High-Speed socket."
        visual={<UsbPackets />}
      >
        <p>
          Schematic U8 is USB0 pins 49 and 50, the High-Speed PHY, with VBUS wired straight to VCC_5V. Schematic
          U5 is GPIO25 and GPIO24, and its VBUS passes a 1.5 A PTC on that connector only. That number is the
          fuse, not a measured device current. Which socket is silk-screened HIGH-SPEED USB OTG is unverified.
        </p>
        <p>
          TinyUSB is plain espressif/tinyusb 0.21.0~6 on rhport 1, not esp_tinyusb. VID and PID default to
          0x1209/0x0001, a pid.codes test ID. The product string is “PocketHunter Collector”. SCSI names it
          PocketHn / PH Collector. Firmware version in this tree is 1.0.0.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="The line protocol"
        title="One ASCII line in. Exactly one OK or ERR line back."
        visual={<SequenceStrip />}
      >
        <p>
          A command is at most 300 bytes. Commands are case-sensitive. nonce and seal are 64 lower-case hex
          characters. A label is 1–64 characters from [A-Za-z0-9._-]. Errors the device can return include
          unknown, toolong, syntax, nonce, seal, time, label, pct, token, sign, counter, and internal.
        </p>
        <p>
          UNLOCK is a 128-hex Ed25519 signature over PH1|unlock|ID|counter, checked with the vendor key in
          license/public.key using Monocypher 4.0.3. A token works once, because the counter moves first. The
          host supplies the time. The device has no clock.
        </p>
      </FeatureRow>

      <section className="border-t border-white/10 py-12">
        <p className="kicker">Try a command</p>
        <h2>The bench speaks the same lines as the protocol document.</h2>
        <p className="lede mb-6">
          The device ID on screen is the example from DEVICE-PROTOCOL.md. Signatures are not computed in the
          browser. The window stays a fixed height and scrolls inside.
        </p>
        <div className="relative overflow-hidden rounded-xl border border-white/10">
          <BorderBeam />
          <ProtocolBench />
        </div>
      </section>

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
