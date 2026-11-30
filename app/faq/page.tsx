import { FaqList } from "@/components/FaqList";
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
        <h1>What the seal means.</h1>
        <p className="lede">The device was there. The suspect computer is still untrusted.</p>
      </header>
      <ProveSplit />
      <div className="mt-10">
        <CollectionTimeline />
      </div>
      <div className="mt-8">
        <FaqList />
      </div>
    </div>
  );
}
