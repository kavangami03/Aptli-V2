import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/lib/site";
import { steps } from "@/content/home";

/**
 * How it works (live copy): three plain step cards, photo on top. No scroll effects in this section.
 * 3 columns on desktop; ≤1199 one centred column of side-by-side cards; ≤575 stacked cards.
 */
export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="paper" data-reveal-off>
      <SectionIntro
        animate={false}
        align="center"
        kicker="How it works"
        title={
          <>
            Start with the{" "}
            <span className="whitespace-nowrap">
              <em className="accent">outcome</em>
              <span className="-ml-[0.08em]">,</span>
            </span>{" "}
            not a complicated rollout
          </>
        }
        answer="Aptli is built to make the first step easier: connect your property, review what surfaces, and decide based on what your hotel actually sees."
      />

      <ol className="mt-stack-xl grid grid-cols-3 gap-grid-gap max-bp1200:mx-auto max-bp1200:max-w-[52rem] max-bp1200:grid-cols-1">
        {steps.map((s) => (
          <li
            key={s.verb}
            className="flex min-w-0 flex-col rounded-[24px] bg-surface p-3 ring-1 ring-line max-bp1200:grid max-bp1200:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-bp1200:items-center max-bp1200:gap-2 max-bp576:flex"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-paper-2 max-bp576:aspect-[16/10]">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 575px) 100vw, (max-width: 1199px) 22rem, 30vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col px-3 pt-5 pb-4 max-bp1200:py-3 max-bp576:pt-5 max-bp576:pb-4">
              <p className="flex items-center gap-2.5 font-display text-small font-bold text-ink">
                <span className="num grid size-8 place-items-center rounded-[9px] bg-brand-600 text-white">{s.n}</span>
                {s.verb}
              </p>
              <h3 className="mt-4 text-h4">{s.title}</h3>
              <p className="mt-3 text-body text-ink-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-stack-lg flex justify-center">
        <Button href={site.primaryCta.href} variant="brand" size="lg">
          {site.primaryCta.label}
        </Button>
      </div>
    </Section>
  );
}
