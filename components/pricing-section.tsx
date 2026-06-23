import type { SiteLinks } from "@/lib/site-urls";

type Plan = {
  name: string;
  locations: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Basic",
    locations: "1 location",
    features: [
      "Table QR ordering",
      "Live kitchen board",
      "Tabs & billing",
      "Menu management",
      "Unlimited guest scans",
      "Analytics dashboard",
      "Table QR print kit",
    ],
  },
  {
    name: "Growth",
    locations: "Up to 3 locations",
    popular: true,
    features: [
      "Everything in Basic",
      "Guest dish photos",
      "Top dishes & reorder analytics",
      "Multi-table floor view",
      "Staff roles per venue",
      "Priority support",
      "Onboarding call",
    ],
  },
  {
    name: "Pro",
    locations: "Up to 6 locations",
    features: [
      "Everything in Growth",
      "Platform multi-venue console",
      "Custom menu import assist",
      "Dedicated account manager",
      "Branch-wise order analytics",
      "Early access features",
      "SLA-backed uptime",
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      aria-hidden
      className="mt-0.5 size-4 shrink-0 text-[#ff4d1f]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      aria-hidden
      className="size-3.5 shrink-0 text-[#ff4d1f]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PricingCard({ plan, applyUrl }: { plan: Plan; applyUrl: string }) {
  const isPopular = plan.popular === true;

  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_8px_32px_rgba(26,21,18,0.08)] sm:p-7 ${
        isPopular ? "border-2 border-[#ff4d1f] ring-4 ring-[#ff4d1f]/10" : "border border-[var(--border)]"
      }`}
    >
      {isPopular ? (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#ff4d1f] px-4 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
          Most Popular
        </span>
      ) : null}

      <h3 className="font-display text-xl font-extrabold text-[var(--foreground)]">{plan.name}</h3>

      <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-[var(--muted)]">
        <LocationIcon />
        {plan.locations}
      </p>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm leading-snug text-[var(--foreground)]">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        className={
          isPopular
            ? "pricing-plan-cta pricing-plan-cta--primary mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#ff4d1f] px-4 py-2.5 text-sm font-bold !text-white shadow-[0_8px_24px_rgba(255,77,31,0.3)] transition hover:bg-[#e03a0e]"
            : "pricing-plan-cta pricing-plan-cta--soft mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#ffefd6] px-4 py-2.5 text-sm font-bold !text-[#ff4d1f] transition hover:bg-[#ffd5c5]"
        }
        href={applyUrl}
        rel="noreferrer"
        style={isPopular ? { color: "#ffffff" } : { color: "#ff4d1f" }}
      >
        Start your free trial
      </a>
    </article>
  );
}

export function PricingSection({ links }: { links: SiteLinks }) {
  return (
    <section className="bg-[#fff7ec] pb-20 pt-0 sm:pb-24" id="pricing">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-t-[1.75rem] bg-[#ff4d1f] px-6 py-12 text-center text-white shadow-[0_12px_40px_rgba(255,77,31,0.25)] sm:rounded-t-[2.25rem] sm:py-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-base text-white/85 sm:text-lg">Start free. Scale as you grow.</p>
        </div>

        <div className="relative z-10 -mt-6 grid gap-6 md:-mt-10 md:grid-cols-3 lg:-mt-12 lg:gap-5">
          {plans.map((plan) => (
            <PricingCard key={plan.name} applyUrl={links.partnerApplyUrl} plan={plan} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-[var(--muted)]">
          Every plan starts with a free trial and partner review. Need more than six locations?{" "}
          <a className="font-semibold text-[#ff4d1f] underline-offset-2 hover:underline" href={links.partnerApplyUrl}>
            Contact us for enterprise pricing
          </a>
          .
        </p>
      </div>
    </section>
  );
}
