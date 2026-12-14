"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mediaConditions } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { stats } from "@/content/home";

/** Entry delay that waits for the first-visit preloader (--intro is 0s when it is skipped). */
const intro = (ms: number) => `calc(var(--intro, 0s) + ${ms}ms)`;

/** Tile tones, v1 hero-tile order: brand, light, brand. */
const tones = [
  { tile: "bg-brand-600 text-white", label: "text-white/80" },
  { tile: "bg-surface text-ink", label: "text-muted" },
  { tile: "bg-brand-600 text-white", label: "text-white/80" },
];

const format = (s: (typeof stats)[number], a: number, b?: number) =>
  `${"prefix" in s ? s.prefix : ""}${Math.round(a)}${b !== undefined ? `–${Math.round(b)}` : ""}${s.suffix}`;

/**
 * The live site's three stats as tiles on the hero's bottom edge (v1 hero-tile shape).
 * The final numbers are in the HTML (SEO, no-JS, reduced motion). With motion allowed, each number
 * counts up from zero when its tile's CSS rise starts (after the preloader). Text only, no layout shift:
 * the value box keeps the final number's width via tabular figures and a min-width in ch.
 */
export function HeroStats() {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(mediaConditions.okMotion, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stat]", ref.current);
        const cleanups: (() => void)[] = [];
        items.forEach((li, i) => {
          const s = stats[i];
          const out = li.querySelector<HTMLElement>("[data-stat-value]");
          if (!out) return;
          const to = "to" in s ? s.to : undefined;
          // From the data, never from the DOM: a second mount (Strict Mode, route return) would read "0".
          const final = format(s, s.value, to);
          cleanups.push(() => (out.textContent = final));
          const state = { a: 0, b: 0 };
          out.textContent = format(s, 0, to !== undefined ? 0 : undefined);
          const run = () =>
            gsap.to(state, {
              a: s.value,
              b: to ?? 0,
              duration: 1.6,
              delay: 0.25,
              ease: "power3.out",
              onUpdate: () => (out.textContent = format(s, state.a, to !== undefined ? state.b : undefined)),
              onComplete: () => (out.textContent = final),
            });
          // The tile's CSS rise has a delay (preloader). Count when it actually starts; if it already ran, count now.
          // (progress is null while the animation is still in its delay)
          const anims = li.getAnimations();
          const started = anims.some(
            (a) => a.playState === "finished" || (a.effect?.getComputedTiming().progress ?? 0) > 0,
          );
          if (started || !anims.length) run();
          else {
            const onStart = () => run();
            li.addEventListener("animationstart", onStart, { once: true });
            cleanups.push(() => li.removeEventListener("animationstart", onStart));
          }
        });
        return () => cleanups.forEach((c) => c());
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div className="container-site relative -mb-px max-bp1200:mb-0 max-bp1200:pb-stack-lg">
      <ul ref={ref} aria-label="Results with Aptli" className="grid grid-cols-3 gap-2 max-bp768:grid-cols-1">
        {stats.map((s, i) => (
          <li
            key={s.label}
            data-stat
            className={cn(
              "flex items-center gap-5 rounded-t-[18px] px-6 py-5 motion-safe:animate-rise max-bp1200:rounded-[16px] max-bp576:gap-4 max-bp576:px-5 max-bp576:py-4",
              tones[i].tile,
            )}
            style={{ animationDelay: intro(360 + i * 90) }}
          >
            <span
              data-stat-value
              className="num min-w-[4.2ch] shrink-0 font-display text-[clamp(2.25rem,1.6rem+2vw,3.75rem)] leading-none font-bold tracking-[-0.03em] max-bp768:min-w-[3.6ch]"
            >
              {format(s, s.value, "to" in s ? s.to : undefined)}
            </span>
            <span className={cn("max-w-[18ch] font-display text-small font-semibold", tones[i].label)}>{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
