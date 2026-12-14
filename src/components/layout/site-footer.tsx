import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { legalNav, mainNav, site, trademarkLine } from "@/lib/site";
import { FooterTiles } from "./footer-tiles";

const year = site.lastUpdated.slice(0, 4); // static: no new Date() under Cache Components

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.7V11H8v3.5h2.5V22H14v-7.5h2.5L17 11h-3V9c0-.3.2-.5.5-.5z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" />
    </>
  ),
  LinkedIn: (
    <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.3 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.5 13.6c0-3-1.6-5-4.3-5-1.4 0-2.4.8-2.8 1.5V8.8h-3.2V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.3l-.2-6.4z" />
  ),
  YouTube: (
    <path d="M21.6 7.2a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 00-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
  ),
};

const linkClass =
  "group/fl inline-flex min-h-6 min-w-6 items-center max-bp1200:min-h-11 max-bp1200:min-w-11 text-small text-paper/65 transition-colors hover:text-paper";
const dash = (
  <span
    aria-hidden
    className="h-px w-0 bg-brand-500 transition-[width,margin] duration-(--duration-base) group-hover/fl:mr-2 group-hover/fl:w-3"
  />
);

/**
 * Footer: three photo action tiles, the brand statement (live site), page links, contact details,
 * social links and the legal bar.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink relative overflow-x-clip bg-ink text-paper">
      <div className="container-site pt-section-y-sm">
        <FooterTiles />
      </div>

      <div className="container-site grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-grid-gap py-stack-xl max-bp1200:grid-cols-3 max-bp768:grid-cols-2 max-bp390:grid-cols-1 max-bp390:gap-y-6">
        <div data-reveal className="max-bp1200:col-span-3 max-bp768:col-span-2 max-bp390:col-span-1">
          <Logo tone="light" />
          <p className="mt-5 max-w-[38ch] text-small text-paper/65 max-bp768:text-body">
            Aptli is an autonomous system for hotels, capturing{" "}
            <em className="text-paper not-italic">missed revenue</em>, strengthening{" "}
            <em className="text-paper not-italic">guest reputation</em>, and ensuring consistent execution across{" "}
            <em className="text-paper not-italic">operations</em>.
          </p>
          <p className="mt-4 font-display text-small font-bold text-paper">
            What used to depend on people… now just happens.
          </p>
        </div>

        <nav aria-label="Explore" data-reveal className="max-bp390:border-t max-bp390:border-white/10 max-bp390:pt-6">
          <h2 className="font-display text-small font-bold text-paper">Explore</h2>
          <ul className="mt-3 grid gap-1.5 max-bp1200:mt-1 max-bp1200:gap-0">
            {[...mainNav, { label: "Request Access", href: site.primaryCta.href }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {dash}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div data-reveal className="max-bp390:border-t max-bp390:border-white/10 max-bp390:pt-6">
          <h2 className="font-display text-small font-bold text-paper">Contact</h2>
          <ul className="mt-3 grid gap-1.5 max-bp1200:mt-1 max-bp1200:gap-0">
            <li>
              <a href={site.contact.phoneHref} className={`${linkClass} whitespace-nowrap`}>
                {dash}
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className={linkClass}>
                {dash}
                {site.contact.email}
              </a>
            </li>
            <li className="pt-1 text-small text-paper/65">
              <address className="not-italic">
                {site.contact.address[0]}
                <br />
                {site.contact.address[1]}
              </address>
            </li>
          </ul>
        </div>

        <div data-reveal className="max-bp390:border-t max-bp390:border-white/10 max-bp390:pt-6">
          <h2 className="font-display text-small font-bold text-paper">Follow</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Aptli on ${s.label}`}
                  className="grid size-11 place-items-center rounded-[12px] bg-white/6 text-paper/80 ring-1 ring-white/10 transition-colors hover:bg-brand-600 hover:text-white hover:ring-brand-600"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
                    {icons[s.label]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal bar */}
      <div className="container-site border-t border-white/10 py-6 text-caption text-paper/55">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 max-bp1200:gap-y-0">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-6 items-center transition-colors hover:text-paper max-bp1200:min-h-11"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="https://www.softqubes.com"
              target="_blank"
              rel="noopener"
              className="font-display font-bold text-paper underline decoration-brand-500 underline-offset-4 transition-colors hover:text-brand-300"
            >
              Softqubes Technologies LLC
            </a>
          </p>
        </div>
        <p className="mt-4 border-t border-white/5 pt-4 text-center text-paper/40">{trademarkLine}</p>
      </div>
    </footer>
  );
}
