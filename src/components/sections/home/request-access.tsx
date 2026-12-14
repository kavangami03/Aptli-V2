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
        <div className="on-ink relative grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-stack-xl rounded-[32px] bg-ink p-stack-xl text-paper max-bp1200:grid-cols-1 max-bp576:p-stack-md">
          <span
            aria-hidden
            className="absolute -bottom-6 left-1/2 h-7 w-14 -translate-x-1/2 bg-ink [clip-path:polygon(0_0,100%_0,50%_100%)]"
          />

          <div className="flex min-w-0 flex-col">
            <Kicker tone="dark" className="self-start">
              Request Access
            </Kicker>
            <h2 className="mt-4 max-w-[16ch] text-h2 text-paper">
              See what insights <em className="accent">Aptli can bring</em> to your property
            </h2>
            <p className="mt-stack-md max-w-[40ch] text-lead text-paper/75">
              Tell us a bit about your property and what you&apos;d like to improve.
            </p>

            <ul className="mt-stack-lg grid gap-3">
              {contactRows.map((r) => {
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-white/8 text-brand-400 ring-1 ring-white/12">
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className="size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {r.icon}
                      </svg>
                    </span>
                    <span className="min-w-0 font-display font-bold">{r.label}</span>
                  </>
                );
                return (
                  <li key={r.label} data-reveal>
                    {r.href ? (
                      <a
                        href={r.href}
                        className="group/c inline-flex items-center gap-4 transition-colors hover:text-brand-300"
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-4">{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>

            <figure
              data-reveal="card"
              className="relative mt-stack-lg aspect-[16/9] overflow-hidden rounded-[22px] ring-4 ring-white/5 max-bp1200:hidden"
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

          <div className="min-w-0 rounded-[24px] bg-surface p-stack-lg text-ink shadow-lg max-bp576:p-5">
            <h3 className="text-h4">Request Access</h3>
            <p className="mt-2 mb-stack-md text-muted">A few details, then we will be in touch to set up a meeting.</p>
            <RequestAccessForm />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
