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
        lede="Open a question. If the repository does not say it, it is not here."
      />
      <div className="bento cols-3 mb-6">
        {[
          ["Device", "USB gadget. Holds the tools and the copies."],
          ["Collector", "Starts from the device. Installs nothing."],
          ["Analyzer", "Later, on the investigator’s PC."],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="font-medium text-white">{t}</p>
            <p className="mt-1 text-sm text-zinc-500">{d}</p>
          </div>
        ))}
      </div>
      <FaqList />
    </div>
  );
}
