import { FaqList } from "@/components/FaqList";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { CollectionTimeline, ProveSplit } from "@/components/visual/ProveSplit";
import { FAQS } from "@/lib/faq";
import { pageMeta, SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "FAQ",
  description:
    "Answers from the PocketHunter repository: what the device signature proves, boot-mode limits, licences, USB IDs, and how to report a vulnerability.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: `${SITE}/faq/`,
          mainEntity: FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
      <header className="page-hero">
        <p className="kicker">FAQ</p>
        <h1>What the seal means.</h1>
        <p className="lede">The device was there. The suspect computer is still untrusted. The questions under the pictures are the ones the repository answers.</p>
      </header>

      <FeatureRow
        eyebrow="Proof"
        title="A signature says this device sealed this folder."
        visual={<ProveSplit />}
      >
        <p>
          The analyzer checks the ECDSA P-256 signature against the device public key inside the vendor-signed
          licence, and it checks every SHA-256 in the manifest. That is what “the device was there” means.
        </p>
        <p>
          It does not mean the suspect PC told the truth. The protocol says so directly: the signature does not
          prove that PC was honest. A pen drive and a boot stick do not get a device signature at all. Their
          file hashes are still checked.
        </p>
      </FeatureRow>

      <FeatureRow
        flip
        eyebrow="Order of work"
        title="Copy and hash happen on the seized machine. The report does not."
        visual={<CollectionTimeline />}
      >
        <p>
          Plug in, copy, hash, seal, then take the card to another computer. The report is that later step.
          Live mode’s screen says “Remove device”. Boot mode says “DONE - remove device”, waits eight seconds,
          and powers the PC off.
        </p>
        <p>
          Security reports go to admin@kritarthagrawal.com. The program is AGPL-3.0-or-later, copyright © 2026
          Kritarth Agrawal.
        </p>
      </FeatureRow>

      <div className="border-t border-white/10 pt-8">
        <FaqList />
      </div>
    </div>
  );
}
