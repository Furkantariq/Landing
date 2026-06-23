import Link from "next/link";
import { AlfredLogo } from "@/components/alfred-logo";
import { LandingFooter } from "@/components/landing-page";
import { readSiteLinks } from "@/lib/site-urls";

export const metadata = {
  title: "Privacy Policy",
  description: "Alfred Privacy Policy — How we handle data, ordering logs, operator analytics, and payment details securely.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last Updated: June 23, 2026
          </p>

          <hr className="my-8 border-[var(--border)]" />

          <section className="prose max-w-none">
            <p className="text-base sm:text-lg leading-relaxed text-[#5f5e5e]">
              At Alfred, we build modern dine-in ordering platforms that respect your privacy.
              This policy explains how we collect, use, and safeguard information when guests
              scan QR codes to place orders, when restaurant operators use our dashboards, and
              when visitors use our websites.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              1. Information We Collect
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              To make dine-in ordering seamless, we collect information necessary to process orders
              and run local restaurant operations.
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>
                <strong>Guest Order Information:</strong> Items ordered, customizations, quantities, table number, venue slug, timestamps, and order status.
              </li>
              <li>
                <strong>Active Session Data:</strong> Temporary browser storage variables (such as local storage values) to keep your table tab active and allow you to view order history during a meal.
              </li>
              <li>
                <strong>Payment Details:</strong> All credit card payments are securely handled directly by PCI-compliant third-party payment processors (such as Stripe). Alfred does not store or see raw credit card numbers.
              </li>
              <li>
                <strong>Guest Uploaded Photos:</strong> If you upload a dish photo to share with the community, it is reviewed by the restaurant operator and, if approved, displayed on the public menu.
              </li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              2. How We Use Your Information
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              We process data to deliver smooth hospitality experiences for guests and operators:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>To route orders and tickets directly to the real-time kitchen board at the restaurant.</li>
              <li>To manage table-level open tabs and calculate bills accurately.</li>
              <li>To provide restaurant operators with aggregated venue analytics (such as top selling items and average check size).</li>
              <li>To maintain and improve the performance, reliability, and security of our services.</li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              3. Data Sharing and Disclosure
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              We respect your trust and do not sell or monetize personal information. Data is shared only under strict operational contexts:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-2 text-[#5f5e5e]">
              <li>
                <strong>With the Dining Venue:</strong> The restaurant you order from receives your full order list, table identifier, and payment confirmation to prepare your food.
              </li>
              <li>
                <strong>Third-Party Integrations:</strong> Secure services hosting our application, database storage, and handling payment processing.
              </li>
              <li>
                <strong>Legal Requirements:</strong> If required by law, we may share information to comply with valid legal processes or protect rights, property, or safety.
              </li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              4. Data Security & Retention
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              We implement industry-standard encryption protocols (SSL/TLS) for data transmission. Dine-in guest order histories are archived to provide restaurants with bookkeeping records, while active session cookies and local storage tokens expire automatically.
            </p>

            <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-[#1b1c1c] border-b border-[var(--border)] pb-2">
              5. Contact Us
            </h2>
            <p className="mt-4 leading-relaxed text-[#5f5e5e]">
              If you have any questions, feedback, or concerns regarding your privacy or data usage on Alfred, please reach out to us at:
            </p>
            <p className="mt-2 text-[#ff4d1f] font-semibold">
              privacy@alfred.menu
            </p>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <LandingFooter links={links} />
    </div>
  );
}
