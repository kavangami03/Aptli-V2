/**
 * Single source of truth for brand facts, navigation and URLs.
 * Copy comes from the live site (https://aptli.ai, read 11 Dec 2026). Change facts here only.
 */

export const site = {
  name: "Aptli",
  legalName: "Aptli",
  tagline: "Always ahead",
  /** Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aptli.ai").replace(/\/$/, ""),
  locale: "en_US",
  /** Entity sentence (footer statement on the live site). Use it verbatim in schema and llms.txt. */
  entity:
    "Aptli is an autonomous system for hotels, capturing missed revenue, strengthening guest reputation, and ensuring consistent execution across operations.",
  description:
    "Aptli helps hotel owners find missed revenue, spot recurring guest issues and see OTA discrepancies, without adding work for stretched teams.",
  primaryCta: { label: "Schedule Meeting", href: "/#contact" },
  secondaryCta: { label: "See how it works", href: "/#how-it-works" },
  logo: "/brand/aptli-logo-dark.png",
  logoOnDark: "/brand/aptli-logo-light.png",
  contact: {
    phone: "866-APTLI-AI",
    /** 866-APTLI-AI on a keypad. */
    phoneHref: "tel:+18662785424",
    email: "sales@aptli.ai",
    address: ["2603 Camino Ramon, Suite 200", "San Ramon, CA 94583"],
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574349718717" },
    { label: "Instagram", href: "https://www.instagram.com/aptliai/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/aptliai/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCUWptHtkGj000g93jtqvigw" },
  ],
  /** Static date of the last content update, used by the sitemap (no new Date() at render). */
  lastUpdated: "2026-12-11",
} as const;

export type NavLink = { label: string; href: string };

/** Header navigation (live site order). Hrefs start with "/" so they work from the legal pages too. */
export const mainNav: NavLink[] = [
  { label: "Mission", href: "/#mission" },
  { label: "Outcomes", href: "/#outcomes" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQs", href: "/#faq" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Cookies Settings", href: "/cookie-policy/" },
];

/** Every route the sitemap lists. */
export const launchPages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/privacy-policy/", priority: 0.3 },
  { path: "/terms-of-service/", priority: 0.3 },
  { path: "/cookie-policy/", priority: 0.3 },
];

/** Systems named on the live site's partner strip (text only, no third-party logos). */
export const partners = [
  "Booking.com",
  "Expedia",
  "Choice Advantage",
  "Google Hotels",
  "SkyTouch",
  "Opera PMS",
  "TripAdvisor",
  "HotelKey",
  "SynXis",
];

export const trademarkLine =
  "Booking.com, Expedia, Choice Advantage, Google Hotels, SkyTouch, Opera PMS, Tripadvisor, HotelKey and SynXis are trademarks of their respective owners.";
