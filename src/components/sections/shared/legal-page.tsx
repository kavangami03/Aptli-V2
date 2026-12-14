import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Kicker, Triangle } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { legalNav } from "@/lib/site";
import type { LegalDoc } from "@/content/legal";

/** Entry delay that waits for the first-visit preloader (--intro is 0s when it is skipped). */
const intro = (ms: number) => `calc(var(--intro, 0s) + ${ms}ms)`;

/**
 * Legal page (privacy, terms, cookies): a light header on the grid ground with the three legal pages as
 * tabs, then the numbered sections in a reading column. Header text is CSS-animated (visible at first paint).
 */
export function LegalPage({ doc, path }: { doc: LegalDoc; path: string }) {
  return (
    <>
      <section className="ground-grid relative overflow-x-clip border-b border-line bg-paper-2 pt-[calc(var(--spacing-header)+var(--spacing-stack-xl))] pb-stack-xl">
        <div className="container-prose">
          <div className="motion-safe:animate-rise" style={{ animationDelay: intro(0) }}>
            <Kicker>Legal</Kicker>
          </div>
          <h1 className="mt-5 text-h1 motion-safe:animate-rise" style={{ animationDelay: intro(100) }}>
            {doc.title}
          </h1>
          <p
            className="mt-stack-md text-lead text-muted motion-safe:animate-rise"
            style={{ animationDelay: intro(180) }}
          >
            {doc.lead}
          </p>
          <nav
            aria-label="Legal pages"
            className="mt-stack-lg motion-safe:animate-rise"
            style={{ animationDelay: intro(260) }}
          >
            <ul className="flex flex-wrap gap-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === path ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-[10px] px-4 font-display text-small font-bold ring-1 transition-colors",
                      l.href === path
                        ? "bg-ink text-paper ring-ink"
                        : "bg-surface text-ink ring-line hover:bg-ink hover:text-paper",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <Section tone="paper" container="prose">
        <div className="grid gap-stack-lg">
          {doc.sections.map((s) => (
            <section
              key={s.heading}
              data-reveal
              className="border-t border-line pt-stack-md first:border-t-0 first:pt-0"
            >
              <h2 className="text-h4">{s.heading}</h2>
              {s.intro && <p className="mt-3 text-ink-2">{s.intro}</p>}
              {s.groups?.map((g, i) => (
                <div key={g.label ?? i} className="mt-4">
                  {g.label && <h3 className="mb-2 text-h6">{g.label}</h3>}
                  <ul className="grid gap-2">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-[6px] bg-brand-50">
                          <Triangle className="size-2" />
                        </span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {s.outro && (
                <p className="mt-4">
                  {s.outro}{" "}
                  {s.email && (
                    <a href={`mailto:${s.email}`} className="font-semibold text-brand-700 underline underline-offset-4">
                      {s.email}
                    </a>
                  )}
                </p>
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
