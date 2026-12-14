"use client";

import { m } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { outcomes } from "@/content/home";

/**
 * Outcomes tabs (WAI-ARIA tabs, automatic activation, ←/→/Home/End). Both panels are always in the HTML
 * (inactive one `hidden`), so crawlers and AI answers read every example. The active pill slides with a
 * shared Motion layout id; a newly shown panel's cards rise in with CSS (transform/opacity only).
 */
export function OutcomesTabs() {
  const [active, setActive] = useState(0);
  const [switched, setSwitched] = useState(false);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    setSwitched(true);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = outcomes.length - 1;
    const next =
      e.key === "ArrowRight"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-stack-xl">
      <div data-reveal className="flex justify-center">
        <div
          role="tablist"
          aria-label="Outcomes"
          className="inline-flex gap-1 rounded-[16px] bg-surface p-1.5 shadow-sm ring-1 ring-line max-bp481:w-full"
        >
          {outcomes.map((o, i) => (
            <button
              key={o.tab}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "relative isolate min-h-12 rounded-[12px] px-6 font-display text-button font-bold transition-colors duration-(--duration-base) max-bp481:flex-1 max-bp481:px-3 max-bp481:text-small",
                i === active ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              {i === active && (
                <m.span
                  layoutId={`${uid}-pill`}
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-[12px] bg-brand-600 shadow-brand"
                  transition={{ duration: 0.45, ease: ease.out }}
                />
              )}
              {o.tab}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll entry on the wrapper only: GSAP never touches the cards, so switching tabs can never leave one hidden. */}
      <div data-reveal="card">
        {outcomes.map((o, i) => (
          <div
            key={o.tab}
            role="tabpanel"
            id={`${uid}-panel-${i}`}
            aria-labelledby={`${uid}-tab-${i}`}
            hidden={i !== active}
            className="mt-stack-lg"
          >
            <ul className="grid grid-cols-2 gap-grid-gap max-bp992:grid-cols-1">
              {o.examples.map((ex, j) => (
                <li
                  key={ex.title}
                  className={cn(
                    "flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-surface shadow-md ring-1 ring-line",
                    switched && "motion-safe:animate-rise",
                  )}
                  style={switched ? { animationDelay: `${j * 90}ms` } : undefined}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-paper-3">
                    <Image
                      src={ex.image}
                      alt={ex.alt}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 991px) 100vw, 46vw"
                      className="object-cover"
                    />
                    <span className="absolute top-4 left-4 rounded-[10px] bg-brand-600 px-3 py-1.5 font-display text-small font-bold text-white shadow-brand">
                      Example {j + 1}
                    </span>
                  </div>
                  <div className="relative flex flex-1 flex-col overflow-hidden p-stack-lg">
                    <span
                      aria-hidden
                      className="num num-outline pointer-events-none absolute -top-2 -right-1 font-display text-[clamp(4.5rem,3.5rem+3vw,7.5rem)] leading-none font-bold"
                    >
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <p className="relative text-small font-semibold text-brand-700">{o.tab}</p>
                    <h3 className="relative mt-3 max-w-[20ch] text-h3">{ex.title}</h3>
                    <p className="relative mt-4 max-w-measure text-muted">{ex.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
