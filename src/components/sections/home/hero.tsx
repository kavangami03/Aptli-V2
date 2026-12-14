import Image from "next/image";
import heroBg from "@/assets/images/home/operators-lobby.jpg";
import { Parallax } from "@/components/motion/parallax";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/ui/section-intro";
import { site } from "@/lib/site";
import { HeroStats } from "./hero-stats";

/** Entry delay that waits for the first-visit preloader (--intro is 0s when it is skipped). */
const intro = (ms: number) => `calc(var(--intro, 0s) + ${ms}ms)`;

/**
 * Hero: full-bleed hotel photo under a dark wash, the live site's question as the H1, two actions,
 * and the three live stats as tiles on the bottom edge.
 * Motion: CSS line rise + accent wipe on load (visible at first paint, LCP safe), photo parallax on scroll.
 */
export function Hero() {
  return (
    <section className="on-ink relative isolate flex min-h-[max(44rem,100svh)] flex-col overflow-x-clip bg-ink text-paper max-bp768:min-h-[max(40rem,92svh)]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Parallax className="absolute inset-[-6%]" amount={8}>
          <Image
            src={heroBg}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover motion-safe:animate-zoom-out"
            style={{ animationDelay: intro(0) }}
          />
        </Parallax>
        <div className="absolute inset-0 bg-ink/60" />
        <div className="absolute inset-0 bg-linear-to-b from-ink/50 via-transparent to-ink/80" />
      </div>

      <div className="container-site flex flex-1 flex-col items-center justify-center pt-[calc(var(--spacing-header)+var(--spacing-stack-lg))] pb-stack-xl text-center">
        <div className="motion-safe:animate-rise" style={{ animationDelay: intro(0) }}>
          <Kicker tone="dark">Hotel Profit Intelligence Platform</Kicker>
        </div>
        {/* Two lines on desktop; natural balanced wrap below 1024. Lines slide up from a mask, then the red block wipes in. */}
        <h1 className="hero-title mt-5 w-full text-display leading-[1.1] [text-wrap:nowrap] text-paper max-bp1024:mx-auto max-bp1024:max-w-[16ch] max-bp1024:[text-wrap:balance]">
          <span className="hero-line">
            <span style={{ animationDelay: intro(120) }}>
              How much profit is <em className="accent hero-accent">hidden</em>
            </span>
          </span>{" "}
          <span className="hero-line">
            <span style={{ animationDelay: intro(240) }}>in your hotel?</span>
          </span>
        </h1>
        <p
          className="mt-5 font-display text-h5 font-bold text-paper motion-safe:animate-rise"
          style={{ animationDelay: intro(160) }}
        >
          Aptli finds it. <span className="text-brand-400">Automatically.</span>
        </p>
        <p
          className="mt-3 max-w-[44rem] text-lead text-paper/80 motion-safe:animate-rise"
          style={{ animationDelay: intro(200) }}
        >
          Missed revenue, recurring guest issues and OTA discrepancies, surfaced without adding work for your team.
        </p>
        <div
          className="mt-stack-lg flex flex-wrap justify-center gap-3 motion-safe:animate-rise max-bp576:w-full max-bp576:flex-col max-bp576:*:w-full"
          style={{ animationDelay: intro(240) }}
        >
          <Button href={site.primaryCta.href} variant="brand" size="lg">
            {site.primaryCta.label}
          </Button>
          <Button href={site.secondaryCta.href} variant="inverse" size="lg">
            {site.secondaryCta.label}
          </Button>
        </div>
      </div>

      <HeroStats />
    </section>
  );
}
