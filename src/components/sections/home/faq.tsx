import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/lib/site";
import { faqs } from "@/content/home";
import { FaqAccordion } from "./faq-accordion";

/**
 * Home FAQ (live questions and answers): a centred accordion in one panel, no scroll effects.
 * The accordion itself (smooth open/close, one open at a time) is the FaqAccordion client leaf.
 */
export function Faq() {
  return (
    <Section id="faq" tone="paper-2" data-reveal-off>
      <SectionIntro
        animate={false}
        align="center"
        kicker="FAQs"
        title={
          <>
            Frequently asked <em className="accent">questions</em>
          </>
        }
        answer="Clear answers before the first call."
      />

      <div className="mx-auto mt-stack-lg max-w-[68rem] rounded-[24px] bg-surface ring-1 ring-line">
        <FaqAccordion items={faqs} />
        {/* Last row: the CTA lives inside the panel, no separate row below */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-stack-md py-4">
          <p className="font-display font-bold text-ink">Still have a question?</p>
          <Button href={site.primaryCta.href} variant="brand">
            {site.primaryCta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
