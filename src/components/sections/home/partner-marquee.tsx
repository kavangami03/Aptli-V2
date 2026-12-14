import { partners } from "@/lib/site";

/** What Aptli surfaces (live site wording), small and dot-separated on the second row. */
const finds = [
  "OTA commission mismatches",
  "Missed or undercharged virtual cards",
  "Recurring guest issues",
  "Guest review workload",
  "OTA discrepancies",
  "Missed revenue",
];

/** Seconds between neighbouring ticks firing: a "being checked" ripple runs along the strip. */
const RIPPLE = 0.5;
const LOOP = partners.length * RIPPLE + 1.2;

function Tick({ i }: { i: number }) {
  const timing = { animationDuration: `${LOOP}s`, animationDelay: `${i * RIPPLE}s` };
  return (
    <span
      aria-hidden
      className="mx-[0.45em] inline-grid size-[0.6em] shrink-0 translate-y-[0.07em] place-items-center rounded-[0.14em] bg-brand-600 text-white motion-safe:animate-[tick-pop_6s_var(--ease-out)_infinite]"
      style={timing}
    >
      <svg
        viewBox="0 0 16 16"
        className="size-[62%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M3.5 8.5l3 3 6-7"
          className="[stroke-dasharray:16] motion-safe:animate-[tick-draw_6s_linear_infinite]"
          style={timing}
        />
      </svg>
    </span>
  );
}

function NameRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {partners.map((c, i) => (
        <li key={c} className="flex items-center whitespace-nowrap text-ink">
          {c}
          <Tick i={i} />
        </li>
      ))}
    </ul>
  );
}

function FindRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {finds.map((c) => (
        <li key={c} className="flex items-center whitespace-nowrap">
          {c}
          <span aria-hidden className="mx-5 size-1.5 rounded-full bg-brand-500" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Partner strip as a ticker tape (v1 design): the systems named on the live site in big display type,
 * a red tick after each, and a small row of what Aptli surfaces moving the other way.
 * CSS transform loops, still for reduced motion. Names only: no third-party logos.
 */
export function PartnerMarquee() {
  return (
    <section
      aria-labelledby="partners-title"
      className="relative overflow-x-clip border-b border-line bg-paper py-stack-lg"
    >
      <div data-reveal className="container-site flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h2 id="partners-title" className="font-display text-h5 font-bold">
          Works alongside the systems you already use
        </h2>
        <p className="text-small text-muted">No system replacement. Your PMS and OTA connections stay as they are.</p>
      </div>

      <div
        data-reveal="card"
        className="mt-stack-md [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex overflow-hidden py-1">
          <div className="flex w-max font-display text-[clamp(2rem,1.2rem+3vw,4.5rem)] leading-[1.15] font-bold tracking-[-0.03em] motion-safe:animate-[marquee_55s_linear_infinite]">
            <NameRow />
            <NameRow hidden />
          </div>
        </div>
        <div className="mt-3 flex overflow-hidden border-y border-line py-3">
          <div className="flex w-max text-small font-medium text-muted motion-safe:animate-[marquee_50s_linear_infinite_reverse]">
            <FindRow />
            <FindRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
