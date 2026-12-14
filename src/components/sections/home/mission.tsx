import Image from "next/image";
import missionImg from "@/assets/images/home/operators-concierge.jpg";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro, Triangle } from "@/components/ui/section-intro";
import { mission } from "@/content/home";

const icons: Record<(typeof mission.values)[number]["icon"], React.ReactNode> = {
  operators: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.4 3.6-5.5 7-5.5s6.2 2.1 7 5.5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </>
  ),
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" />,
  hotel: (
    <>
      <path d="M5 21V5a1 1 0 011-1h12a1 1 0 011 1v16M3 21h18" />
      <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" />
    </>
  ),
};

/**
 * Mission & Values (live copy, v1 design): intro + checklist beside a photo that opens from an inset
 * window as it scrolls in, then the four values as numbered cards.
 */
export function Mission() {
  return (
    <Section id="mission" tone="paper">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-stack-xl gap-y-stack-lg max-bp992:grid-cols-1">
        <div className="min-w-0">
          <SectionIntro
            kicker="Mission & Values"
            title={
              <>
                Find what&apos;s being missed. <em className="accent">Fix it</em> before it compounds.
              </>
            }
            answer={mission.body}
          />
          <ul className="mt-stack-lg grid gap-2.5">
            {mission.points.map((p) => (
              <li
                key={p}
                data-reveal="card"
                className="flex items-center gap-3 rounded-[12px] bg-surface px-4 py-3 font-medium ring-1 ring-line"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-[7px] bg-brand-50">
                  <Triangle className="size-2" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <ClipReveal className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-paper-3 max-bp992:aspect-[16/10]">
          <Image
            src={missionImg}
            alt="A hotel concierge welcoming guests at reception"
            fill
            placeholder="blur"
            sizes="(max-width: 991px) 100vw, 48vw"
            className="object-cover"
          />
        </ClipReveal>
      </div>

      <ul className="mt-stack-xl grid grid-cols-4 gap-grid-gap max-bp1200:grid-cols-2 max-bp576:grid-cols-1">
        {mission.values.map((v, i) => (
          <li
            key={v.title}
            data-reveal="card"
            className="group/val relative flex min-w-0 flex-col overflow-hidden rounded-[22px] bg-surface p-stack-md ring-1 ring-line transition-[translate,box-shadow] duration-(--duration-slow) ease-(--ease-out) hover:-translate-y-1 hover:shadow-md"
          >
            <span
              aria-hidden
              className="num num-outline pointer-events-none absolute -top-2 right-3 font-display text-[clamp(3.5rem,3rem+2vw,5.5rem)] leading-none font-bold"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="relative grid size-12 place-items-center rounded-[12px] bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-(--duration-base) group-hover/val:bg-brand-600 group-hover/val:text-white group-hover/val:ring-brand-600">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icons[v.icon]}
              </svg>
            </span>
            <h3 className="relative mt-stack-md text-h5">{v.title}</h3>
            <p className="relative mt-2 text-muted">{v.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
