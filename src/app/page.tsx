import { PageMain } from "@/components/layout/page-main";
import { JsonLd } from "@/components/seo/json-ld";
import { Faq } from "@/components/sections/home/faq";
import { Hero } from "@/components/sections/home/hero";
import { HowItWorks } from "@/components/sections/home/how-it-works";
import { Mission } from "@/components/sections/home/mission";
import { Outcomes } from "@/components/sections/home/outcomes";
import { PartnerMarquee } from "@/components/sections/home/partner-marquee";
import { RequestAccess } from "@/components/sections/home/request-access";
import { faqSchema, softwareSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { faqs } from "@/content/home";

export const metadata = pageMetadata({
  title: "Aptli: Always ahead of unseen revenue gaps",
  description:
    "Aptli helps hotel owners find missed revenue, spot recurring guest issues and see OTA discrepancies, without adding work for stretched teams.",
  path: "/",
  absoluteTitle: true,
});

/**
 * Homepage. Section order follows the live site (aptli.ai):
 * hero + stats → partner strip → mission & values → outcomes → how it works → FAQ → request access.
 */
export default function Home() {
  return (
    <PageMain>
      <JsonLd data={[softwareSchema(), faqSchema(faqs)]} />
      <Hero />
      <PartnerMarquee />
      <Mission />
      <Outcomes />
      <HowItWorks />
      <Faq />
      <RequestAccess />
    </PageMain>
  );
}
