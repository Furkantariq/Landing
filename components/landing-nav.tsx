import { AlfredLogo } from "@/components/alfred-logo";
import type { SiteLinks } from "@/lib/site-urls";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

const navLinkClass =
  "text-sm font-semibold text-white transition hover:text-white/90";

export function LandingNav({ links }: { links: SiteLinks }) {
  return (
    <header className="landing-nav sticky top-0 z-50 border-b border-[#e03a0e]/30 bg-[#ff4d1f] text-white shadow-[0_4px_24px_rgba(255,77,31,0.35)]">
      <div className="landing-nav-inner relative flex items-center justify-between gap-4">
        <AlfredLogo className="shrink-0" variant="nav" />

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex lg:gap-8"
        >
          {navLinks.map((item) => (
            <a key={item.href} className={navLinkClass} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          {links.staffLoginUrl ? (
            <a
              className={`hidden sm:inline ${navLinkClass}`}
              href={links.staffLoginUrl}
              rel="noreferrer"
            >
              Staff login
            </a>
          ) : null}
          <a
            className="landing-nav-cta inline-flex h-11 items-center justify-center rounded-xl bg-[#1a1512] px-5 text-sm font-bold text-white shadow-md transition hover:bg-black sm:h-12 sm:px-6"
            href={links.partnerApplyUrl}
            rel="noreferrer"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
