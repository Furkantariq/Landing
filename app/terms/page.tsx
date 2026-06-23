import Link from "next/link";
import { AlfredLogo } from "@/components/alfred-logo";
import { LandingFooter } from "@/components/landing-page";
import { readSiteLinks } from "@/lib/site-urls";

export const metadata = {
  title: "Terms & Conditions",
  description: "Alfred Terms & Conditions — Rules of use, dine-in ordering, digital payments, tab closures, and operator responsibilities.",
};

export default function TermsPage() {
  const links = readSiteLinks();

  return (
    <div className="min-h-dvh bg-[#fbf9f8] flex flex-col font-body text-[#1b1c1c]">
      {/* Navigation Header */}
      <header className="border-b border-[#e03a0e]/30 bg-[#ff4d1f] text-white shadow-[0_4px_24px_rgba(255,77,31,0.35)]">
        <div className="landing-nav-inner relative flex items-center justify-between gap-4">
          <AlfredLogo className="shrink-0" variant="nav" />
          <Link
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#1a1512] px-5 text-sm font-bold text-white shadow-md transition hover:bg-black sm:h-12 sm:px-6"
            href="/"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-4xl w-full px-5 py-12 sm:py-20">
        <div className="border border-[var(--border)] bg-white rounded-3xl p-6 sm:p-12 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d1f]">
            Legal Agreements
          </p>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1b1c1c]">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last Updated: June 23, 2026
          </p>

          <hr className="my-8 border-[var(--border)]" />

          <section className="prose max-w-none">
            <p className="text-base sm:text-lg leading-relaxed text-[#5f5e5e]">
              Welcome to Alfred. Please read these Terms & Conditions carefully.
              By using our QR-based dine-in menu, opening tabs, placing orders, or accessing
              our administration dashboard, you agree to be bound by these terms.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              1. Acceptance of Terms
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              By accessing the Alfred dining menu via table QR codes or scanning devices, you agree to comply with and be bound by these terms, as well as our Privacy Policy. If you do not agree to these terms, you should not place orders through the platform.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              2. Dine-In Ordering & Restaurant Service
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              Alfred acts as a technology intermediary between you (the Guest) and the dining establishment (the Restaurant):
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>
                <strong>Order Fulfillment:</strong> The Restaurant is solely responsible for food preparation, ingredient listing, allergen safety, preparation times, and direct table service.
              </li>
              <li>
                <strong>Prices and Details:</strong> Prices, descriptions, and tax rates displayed on the digital menu are set and maintained by the Restaurant.
              </li>
              <li>
                <strong>Alcohol Purchases:</strong> If you order alcoholic beverages, you must be of legal drinking age. The Restaurant reserves the right to verify physical identification before serving alcohol at the table.
              </li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              3. Payments, Tabs, & Billing
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              When you open a digital table tab or pay for items on Alfred:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>
                <strong>Authorization:</strong> You authorize the charge of the specified total amount, including applicable sales tax, service fees, tips, and processing fees.
              </li>
              <li>
                <strong>Tab Closure:</strong> When you open a tab, a pre-authorization hold may be placed on your payment method. You agree to finalize and close your tab using a valid payment method before leaving the venue.
              </li>
              <li>
                <strong>Payment Processing:</strong> Transactions are handled by third-party processors (such as Stripe) and are subject to their service terms.
              </li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              4. Media Uploads & Guest Photos
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              If you upload dish photographs to Alfred during your meal:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>You warrant that you took the photo and have the right to share it.</li>
              <li>You grant Alfred and the dining venue a non-exclusive, royalty-free, perpetual, worldwide license to use, display, and distribute the image on menus and promotional materials.</li>
              <li>We reserve the right to remove any image for any reason, including low quality, irrelevance, or inappropriate content.</li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              5. Disclaimer of Liability
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              Alfred is provided on an &quot;as is&quot; and &quot;as available&quot; basis. Alfred is not liable for kitchen preparation errors, food poisoning, allergen cross-contamination, restaurant staff behavior, or transaction disputes between you and the Restaurant.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              6. Intellectual Property
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              All components of the Alfred interface, source code, logos, assets, illustrations, animations, database schemas, and documentation are the exclusive property of Alfred or its licensors. You may not copy, reverse-engineer, scrape, or reuse them.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              7. Updates & Modifications
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              We reserve the right to update these terms at any time. Continued use of the platform after updates indicates your acceptance of the revised Terms and Conditions.
            </p>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <LandingFooter links={links} />
    </div>
  );
}
