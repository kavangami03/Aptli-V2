import { FaqRead } from "@/components/sections/shared/faq-read";
import { site } from "@/lib/site";
import { faqImages, faqs } from "@/content/home";

/** Home FAQ (live questions and answers, v1 scroll-read design). One photo per question, none repeated. */
export function Faq() {
  return (
    <FaqRead
      kicker="FAQs"
      title={
        <>
          Frequently asked <em className="accent">questions</em>
        </>
      }
      intro="Clear answers before the first call."
      items={faqs}
      images={faqImages}
      cta={site.primaryCta}
    />
  );
}
