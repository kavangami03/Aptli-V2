import Image from "next/image";
import handshake from "@/assets/images/home/cta-handshake.jpg";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { Kicker } from "@/components/ui/section-intro";
import { site } from "@/lib/site";
import { RequestAccessForm } from "./request-access-form";

const contactRows = [
  {
    label: site.contact.phone,
    href: site.contact.phoneHref,
    icon: <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />,
  },
  {
    label: site.contact.email,
    href: `mailto:${site.contact.email}`,
    icon: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M4 7l8 6 8-6" />
      </>
    ),
  },
  {
    label: site.contact.address.join(", "),
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

/**
 * Request Access (#contact): the live site's form section in v1's closing-CTA design. A dark card with
 * a notch tail: headline, contact details and a photo on the left, the white form card on the right.
 */
export function RequestAccess() {
  return (
    <Section id="contact" tone="paper" className="pb-[calc(var(--spacing-section-y)+1.5rem)]">
      <Reveal>
        {/* No `on-ink` here: the white form card sits inside, and its Submit must use the light-ground hover. */}
        <div className="relative grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-stack-lg rounded-[28px] bg-ink p-stack-lg text-paper max-bp1200:grid-cols-1 max-bp576:p-stack-md">
          <span
            aria-hidden
            className="absolute -bottom-6 left-1/2 h-7 w-14 -translate-x-1/2 bg-ink [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />

          <div className="flex min-w-0 flex-col">
            <Kicker tone="dark" className="self-start">
              Request Access
            </Kicker>
            <h2 className="mt-4 max-w-[18ch] text-h3 text-paper">
              See what insights <em className="accent">Aptli can bring</em> to your property
            </h2>
            <p className="mt-3 max-w-[40ch] text-body text-paper/75">
              Tell us a bit about your property and what you&apos;d like to improve.
            </p>

            <ul className="mt-stack-md grid gap-1">
              {contactRows.map((r) => {
                const inner = (
                  <>
                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-white/8 text-brand-400 ring-1 ring-white/12">
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className="size-[1.125rem]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {r.icon}
                      </svg>
                    </span>
                    <span className="min-w-0 font-display text-small font-bold">{r.label}</span>
                  </>
                );
                return (
                  <li key={r.label} data-reveal>
                    {r.href ? (
                      <a
                        href={r.href}
                        className="group/c inline-flex min-h-11 items-center gap-3 transition-colors hover:text-brand-300"
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center gap-3">{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>

            <figure
              data-reveal="card"
              className="relative mt-stack-md min-h-48 flex-1 overflow-hidden rounded-[20px] ring-4 ring-white/5 max-bp1200:hidden"
            >
              <Image
                src={handshake}
                alt="A hotel owner shaking hands after a first meeting"
                fill
                placeholder="blur"
                sizes="38vw"
                className="object-cover"
              />
            </figure>
          </div>

          <div className="min-w-0 rounded-[24px] bg-surface p-stack-md text-ink shadow-lg max-bp576:p-5">
            <h3 className="text-h5">Request Access</h3>
            <p className="mt-1 mb-4 text-small text-muted">
              A few details, then we will be in touch to set up a meeting.
            </p>
            <RequestAccessForm />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
