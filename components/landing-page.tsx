import Link from "next/link";

import { AlfredLogo } from "@/components/alfred-logo";
import { HeroPhoneShowcase } from "@/components/hero-phone-showcase";
import { LandingNav } from "@/components/landing-nav";
import { PricingSection } from "@/components/pricing-section";
import {
  guestTableLinksUrl,
  type ShowcaseVenue,
  type SiteLinks,
} from "@/lib/site-urls";

const whyChoose = [
  {
    title: "One QR per table",
    desc: "Print a code for each table. Guests scan and land on your branded menu — no app download needed.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h3v3h-3zM19 15h1v6h-1z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Live kitchen board",
    desc: "Orders hit a real-time ticket board so your team sees table, items, and status without shouting across the floor.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h10M4 18h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Tabs & billing",
    desc: "Open a tab per table, let guests request the bill, and close out with tax calculated automatically.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M7 4h10v16H7zM9 8h6M9 12h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Venue analytics",
    desc: "Sales today, top dishes, reorder rate, and active tables — insights built for operators, not spreadsheets.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M5 19V9M12 19V5M19 19v-7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Guided discovery",
    desc: "Taste filters, dish stories, and smart browse help guests find what they want faster — bigger checks, less friction.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.3L12 15.8 7.2 17.8l.9-5.3L4.2 8.7l5.4-.8L12 3z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Guest dish photos",
    desc: "Diners share photos of what they ordered. Approve the best shots to freshen up your menu with real food.",
    icon: (
      <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path d="M4 7h4l2-2h4l2 2h4v12H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" strokeLinejoin="round" />
      </svg>
    ),
  },
] as const;

const setupSteps = [
  {
    step: "1",
    title: "Register your restaurant",
    desc: "Apply with your venue name. Our team reviews and sets up your Alfred console.",
  },
  {
    step: "2",
    title: "Display your QR codes",
    desc: "Add tables in staff admin and print a QR for each — or open the table-links page on a tablet.",
  },
  {
    step: "3",
    title: "Watch orders flow",
    desc: "Guests order from their phones. You track tickets, bills, and repeat visits from one dashboard.",
  },
] as const;

const faqs = [
  {
    q: "Do guests need to download an app?",
    a: "No. Guests scan your table QR and order in the mobile browser. Nothing to install.",
  },
  {
    q: "How long does setup take?",
    a: "Most venues are live the same day — add your menu, create tables, and print QR codes from staff admin.",
  },
  {
    q: "Can I use one QR for every table?",
    a: "Each table gets its own QR so orders land on the right tab. You can also share a venue table-links page for staff.",
  },
  {
    q: "What do staff use day to day?",
    a: "A web-based console for menu, live orders, bills, tables, analytics, and guest photos — works on tablet or laptop.",
  },
  {
    q: "How do I get started?",
    a: "Submit a partner request. After approval you'll receive staff login credentials for your venue.",
  },
] as const;

const stats = [
  { value: "0", label: "Guest app downloads" },
  { value: "2 min", label: "Typical table QR setup" },
  { value: "Live", label: "Kitchen order board" },
] as const;

function PrimaryButton({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "landing-primary-cta inline-flex min-h-11 items-center justify-center rounded-xl bg-[#ff4d1f] px-6 py-2.5 text-sm font-bold !text-white shadow-[0_8px_24px_rgba(255,77,31,0.28)] transition hover:bg-[#e03a0e] hover:shadow-[0_12px_32px_rgba(255,77,31,0.32)]";
  if (external) {
    return (
      <a className={className} href={href} rel="noreferrer" style={{ color: "#ffffff" }}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href} style={{ color: "#ffffff" }}>
      {children}
    </Link>
  );
}

function HeroSection({
  links,
  showcaseVenue,
}: {
  links: SiteLinks;
  showcaseVenue: ShowcaseVenue | null;
}) {
  return (
    <section className="bg-white pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="grid gap-6 lg:gap-10 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 px-5 sm:px-8 lg:pl-[4.75rem] lg:pr-4 lg:pt-56 xl:pl-[5.25rem] xl:pt-72 lg:col-span-7 xl:col-span-8">
          <div className="lg:pl-2 xl:pl-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4d1f]">
            QR dine-in ordering for restaurants
          </p>
          <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[2.75rem] xl:text-[3.1rem]">
            Mobile ordering that brings guests{" "}
            <br className="hidden lg:inline" />
            <span className="landing-gradient-text">back to the table.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg lg:text-sm xl:text-base">
            Alfred replaces paper menus and shouted orders with a beautiful phone experience — plus a{" "}
            <br className="hidden lg:inline" />
            staff console for tickets, tabs, and analytics. Set up in minutes, no guest app required.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryButton external href={links.partnerApplyUrl}>
              Register your restaurant
            </PrimaryButton>
            {showcaseVenue ? (
              <a
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#ff4d1f] bg-transparent px-6 py-2.5 text-sm font-bold text-[#ff4d1f] transition hover:bg-[#ff4d1f] hover:text-white"
                href={guestTableLinksUrl(links.guestAppOrigin, showcaseVenue.slug)}
                rel="noreferrer"
              >
                See live demo
              </a>
            ) : null}
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-8">
            {stats.map((stat) => (
              <li key={stat.label}>
                <p className="text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{stat.label}</p>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <div className="landing-hero-phones-gutter min-w-0 lg:pt-2 lg:col-span-5 xl:col-span-4 lg:self-start">
          <HeroPhoneShowcase />
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="border-y border-[var(--border)] bg-white py-20 sm:py-24" id="features">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Why restaurants choose Alfred
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            Everything you need to run modern dine-in — from the first scan to the settled bill.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition hover:border-[#ff4d1f]/25 hover:shadow-[0_12px_40px_rgba(255,77,31,0.08)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[#ff4d1f]">
                {feature.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--foreground)]">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{feature.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-24" id="how-it-works">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Set up in 3 steps
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">
            Go live fast — most venues are ordering the same day they sign up.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {setupSteps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#ff4d1f] text-sm font-extrabold text-white">
                {item.step}
              </span>
              <h3 className="mt-5 text-xl font-bold text-[var(--foreground)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function VenuesSection({ links }: { links: SiteLinks }) {
  if (links.showcaseVenues.length === 0) return null;

  return (
    <section className="border-y border-[var(--border)] bg-[var(--muted-bg)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
            See Alfred in action
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">
            Open a live venue&apos;s table QR page and preview the guest experience.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.showcaseVenues.slice(0, 6).map((venue) => (
            <li key={venue.slug}>
              <a
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#ff4d1f]/30 hover:shadow-md"
                href={guestTableLinksUrl(links.guestAppOrigin, venue.slug)}
                rel="noreferrer"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Live venue
                  </p>
                  <p className="mt-2 text-xl font-bold text-[var(--foreground)] group-hover:text-[#ff4d1f]">
                    {venue.name}
                  </p>
                </div>
                <span className="mt-5 text-sm font-bold text-[#ff4d1f]">View table links →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-white py-20 sm:py-24" id="faq">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">
            Quick answers about how Alfred works for your restaurant.
          </p>
        </div>

        <dl className="mt-12 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-[var(--border)] bg-[var(--background)] px-5 py-4 sm:px-6 sm:py-5"
            >
              <dt className="text-base font-bold text-[var(--foreground)]">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CtaSection({ links }: { links: SiteLinks }) {
  return (
    <section className="border-y border-[var(--border)] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Ready to bring Alfred to your floor?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)]">
          Register your restaurant today. Our team reviews applications and gets you set up with
          staff access.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PrimaryButton external href={links.partnerApplyUrl}>
            Request to join
          </PrimaryButton>
          {links.staffLoginUrl ? (
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#ff4d1f] px-6 py-2.5 text-sm font-bold text-[#ff4d1f] transition hover:bg-[#ff4d1f] hover:!text-white"
              href={links.staffLoginUrl}
              rel="noreferrer"
              style={{ color: "#ff4d1f" }}
            >
              Staff sign in
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function LandingFooter({ links }: { links: SiteLinks }) {
  return (
    <footer className="landing-footer border-t border-[#e03a0e]/30 bg-[#ff4d1f] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <AlfredLogo variant="footer" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
            Mobile dine-in ordering for modern restaurants. QR menus, live kitchen board, tabs, and
            analytics in one platform.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Product</p>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            <li>
              <a className="text-white/90 transition hover:text-white" href="#features">
                Features
              </a>
            </li>
            <li>
              <a className="text-white/90 transition hover:text-white" href="#how-it-works">
                How it works
              </a>
            </li>
            <li>
              <a className="text-white/90 transition hover:text-white" href="#pricing">
                Pricing
              </a>
            </li>
            <li>
              <a className="text-white/90 transition hover:text-white" href="#faq">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Get started</p>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            <li>
              <a className="text-white/90 transition hover:text-white" href={links.partnerApplyUrl} rel="noreferrer">
                Partner apply
              </a>
            </li>
            {links.staffLoginUrl ? (
              <li>
                <a className="text-white/90 transition hover:text-white" href={links.staffLoginUrl} rel="noreferrer">
                  Staff login
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-white/65">
        <p>© {new Date().getFullYear()} Alfred. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link className="hover:text-white transition" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="hover:text-white transition" href="/terms">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage({ links }: { links: SiteLinks }) {
  const showcaseVenue = links.showcaseVenues[0] ?? null;

  return (
    <main className="min-h-dvh overflow-x-hidden">
      <LandingNav links={links} />
      <HeroSection links={links} showcaseVenue={showcaseVenue} />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection links={links} />
      <VenuesSection links={links} />
      <FaqSection />
      <CtaSection links={links} />
      <LandingFooter links={links} />
    </main>
  );
}
