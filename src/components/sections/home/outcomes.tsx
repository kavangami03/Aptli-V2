import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { OutcomesTabs } from "./outcomes-tabs";

/** Outcomes (live copy, v1 design): centred intro on the dotted ground, then the two tabs of examples. */
export function Outcomes() {
  return (
    <Section id="outcomes" tone="paper-2" className="ground-dots">
      <SectionIntro
        align="center"
        kicker="Outcomes"
        title={
          <>
            See where routine hotel workflows may be <em className="accent">costing</em> you money
          </>
        }
        answer="Hotels can lose revenue without anyone doing anything obviously wrong. Aptli brings the gaps into view."
      />
      <OutcomesTabs />
    </Section>
  );
}
