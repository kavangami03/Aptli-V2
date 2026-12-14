"use client";

import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { duration, ease } from "@/lib/motion";
import { mainNav, site } from "@/lib/site";

/**
 * Sticky header.
 * - Transparent over the dark home hero, then soft-white after 24px of scroll.
 * - Always stays in view (sticky); the active section is highlighted in the nav.
 * - Desktop (≥1200): inline anchor nav. Touch widths: full-screen menu.
 */
const DARK_HERO_ROUTES = ["/"];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Pages whose hero is a dark photo: header text is light until the user scrolls.
  const overDark = !scrolled && !menuOpen && DARK_HERO_ROUTES.includes(pathname);

  // The header always stays in view (sticky). Scrolling only switches it to its solid ground.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY > 24;
        setScrolled((prev) => (prev === y ? prev : y));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Scroll spy (home only): the nav link whose section crosses a thin band near the middle of the
  // screen is marked active. Over the hero and the contact form no link is active.
  const [spy, setSpy] = useState<string | null>(null);
  const active = pathname === "/" ? spy : null;
  useEffect(() => {
    if (pathname !== "/") return;
    const els = mainNav
      .map((item) => document.getElementById(item.href.split("#")[1] ?? ""))
      .filter((el): el is HTMLElement => el !== null);
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inBand.add(e.target.id) : inBand.delete(e.target.id)));
        setSpy(els.find((el) => inBand.has(el.id))?.id ?? null);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Transient UI resets when the route is hidden by <Activity> or changes.
  useLayoutEffect(() => {
    return () => setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Background on its own layer: only its opacity animates (no blur, no colour repaint). */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10 bg-paper/95 shadow-[0_1px_0_var(--color-line),0_8px_24px_-12px_rgb(20_20_19/0.12)] transition-opacity duration-300",
            scrolled || menuOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="container-site flex h-header items-center justify-between gap-6">
          {/* Both logos are always loaded; we crossfade instead of swapping the image (no flash). */}
          <Link href="/" aria-label="Aptli home" className="relative inline-flex min-h-11 items-center">
            <span className={cn("transition-opacity duration-300", overDark ? "opacity-0" : "opacity-100")}>
              <Logo priority tone="dark" href={null} />
            </span>
            <span
              aria-hidden
              className={cn(
                "absolute inset-0 flex items-center transition-opacity duration-300",
                overDark ? "opacity-100" : "opacity-0",
              )}
            >
              <Logo priority tone="light" href={null} />
            </span>
          </Link>

          <nav aria-label="Main" className="max-bp1200:hidden">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const isActive = active === item.href.split("#")[1];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative isolate inline-flex h-11 items-center rounded-[10px] px-4 font-display text-nav font-semibold transition-colors duration-300",
                        isActive
                          ? "text-paper"
                          : overDark
                            ? "text-paper hover:bg-white/10"
                            : "text-ink hover:bg-paper-2",
                      )}
                    >
                      {/* Active pill: fades and scales in (transform/opacity only). */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-0 -z-10 rounded-[10px] bg-ink transition-[opacity,scale] duration-300 ease-(--ease-out)",
                          isActive ? "scale-100 opacity-100" : "scale-90 opacity-0",
                        )}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Over the dark hero the header has no ground, so the CTA uses its on-dark hover (wipes to white) */}
          <div className={cn("flex items-center gap-2", overDark && "on-ink")}>
            <Button href={site.primaryCta.href} variant="brand" className="max-bp576:hidden">
              {site.primaryCta.label}
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                "relative hidden size-11 items-center justify-center rounded-[12px] max-bp1200:inline-flex",
                overDark ? "bg-paper text-ink" : "bg-ink text-paper",
              )}
            >
              <span
                className={cn(
                  "absolute h-0.5 w-5 rounded bg-current transition-transform duration-(--duration-base)",
                  menuOpen ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "absolute h-0.5 w-5 rounded bg-current transition-transform duration-(--duration-base)",
                  menuOpen ? "-rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-header"
            data-lenis-prevent
          >
            <m.nav
              aria-label="Mobile"
              className="container-site flex min-h-full flex-col pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {mainNav.map((item, i) => (
                <m.div
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: duration.slow, ease: ease.out }}
                  className="border-b border-line py-3"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === item.href.split("#")[1] ? "location" : undefined}
                    className="flex min-h-11 items-center gap-4 font-display text-h4 font-bold aria-[current=location]:text-brand-600"
                  >
                    <span className="num text-small text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </m.div>
              ))}
              <m.div
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                className="mt-auto grid gap-4 pt-8"
              >
                <Button
                  href={site.primaryCta.href}
                  variant="brand"
                  size="lg"
                  arrow
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {site.primaryCta.label}
                </Button>
                <p className="text-small text-muted">
                  Questions? Email us at{" "}
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-semibold text-ink underline decoration-brand-500 underline-offset-4"
                  >
                    {site.contact.email}
                  </a>
                </p>
              </m.div>
            </m.nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
