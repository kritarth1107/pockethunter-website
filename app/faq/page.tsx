import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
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
      <PageHero
        kicker="PH-DOC / 07"
        title="Questions the docs already answer."
        lede="Short answers first, then the detail that makes them precise. Each one is taken from the README, the firmware notes, the protocol, the boot document or the security policy. If the repository does not say it, it is not here."
      />
      <FaqList />
    </div>
  );
}
