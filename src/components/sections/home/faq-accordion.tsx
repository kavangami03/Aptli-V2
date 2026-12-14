"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * FAQ accordion: exactly one answer is always open (the first by default); opening another closes it,
 * smoothly (grid rows 0fr → 1fr). The open question cannot be collapsed (aria-disabled, WAI-ARIA).
 * Every answer stays in the HTML (search engines and faqSchema); closed answers are `inert`.
 * Buttons show no focus ring on mouse click; keyboard focus gets a background tint.
 */
export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const uid = useId();
  const [open, setOpen] = useState(0);

  return (
    <>
      {items.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={f.question} className="relative border-line [&+&]:border-t">
            {/* Red bar beside the open question */}
            <span
              aria-hidden
              className={cn(
                "absolute top-5 left-0 h-7 w-1 rounded-r-full bg-brand-600 transition-transform duration-300 ease-(--ease-out)",
                isOpen ? "scale-y-100" : "scale-y-0",
              )}
            />
            <h3>
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-disabled={isOpen || undefined}
                onClick={() => setOpen(i)}
                className={cn(
                  "flex min-h-11 w-full cursor-pointer items-start gap-4 px-stack-md py-5 text-left transition-colors outline-none focus-visible:bg-paper-2 aria-disabled:cursor-default",
                  i === 0 && "rounded-t-[24px]",
                )}
              >
                <span className="num mt-[0.2em] shrink-0 font-display text-small font-bold text-brand-600">
                  {pad(i + 1)}
                </span>
                <span className="min-w-0 flex-1 font-display text-h5 font-bold text-ink">{f.question}</span>
                <span aria-hidden className="relative mt-[0.15em] size-6 shrink-0 text-ink">
                  <span className="absolute top-1/2 left-1/2 h-0.5 w-3.5 -translate-1/2 rounded-full bg-current" />
                  <span
                    className={cn(
                      "absolute top-1/2 left-1/2 h-3.5 w-0.5 -translate-1/2 rounded-full bg-current transition-transform duration-300 ease-(--ease-out)",
                      isOpen && "scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-400 ease-(--ease-out) motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="-mt-2 pr-[calc(var(--spacing-stack-md)+2.5rem)] pb-5 pl-[calc(var(--spacing-stack-md)+2.25rem)] text-body text-ink-2 max-bp576:pr-[var(--spacing-stack-md)]">
                  {f.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
