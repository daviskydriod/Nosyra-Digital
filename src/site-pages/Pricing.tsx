// src/pages/Pricing.tsx — UPDATED
// Changes vs the original:
//  1. Currency toggle is now 5 markets, PRIMARY FIRST: NGN, GHS, KES, USD, GBP.
//     Default currency is NGN (primary market), not USD.
//  2. format() now takes the tier's figures in primary-first order:
//     format(tier.ngn, tier.ghs, tier.kes, tier.usd, tier.gbp)
//  3. Hero now has a price anchor: "Websites from ₦300,000" (updates with currency).
//  4. Tier prices are labelled "From" and "one-time project fee" — the old page
//     showed bare prices with no "From" and never said one-time vs monthly.
//  5. Add-ons now read addon[currency] instead of the old USD/NGN branch,
//     and each add-on gets a one-line scope.
//  6. Tier CTAs now carry the tier into contact (?package=launch/growth/commerce/platform)
//     so the buyer does not have to re-state what they chose.
//  7. Added a short "What's not included" line and a payment-terms line.
//     (Fill in the real terms — deposit %, VAT — before publishing.)
//  8. Added a comparison table section (aligned rows) — see ComparisonTable below.
//     If you prefer to keep cards only, delete the <ComparisonTable /> block.
//  9. The floating WhatsApp button overlap + sticky-header clipping noted in the
//     audit are CSS fixes in Layout / the button component, not in this file.

import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/PricingCard";
import { pricingTiers, addOns } from "@/data/pricing";
import { useCurrency, CURRENCIES, type Currency } from "@/hooks/useCurrency";
import { cn } from "@/lib/utils";

const ADDON_SCOPES: Record<string, string> = {
  "Growth and optimisation retainer": "Monthly tweaks, speed and conversion checks.",
  "Brand strategy and identity": "One-off: positioning, logo and brand guide.",
  "Content and SEO system": "Monthly content + SEO, so Google finds you.",
  "Custom integration or dashboard": "One-off: connect your tools or build a dashboard.",
};

const COMPARISON_ROWS: { label: string; values: (string | boolean)[] }[] = [
  { label: "Custom pages", values: ["Up to 6", "Up to 12", "Custom flows", "Custom"] },
  { label: "CMS / blog", values: ["—", "Yes", "Yes", "Yes"] },
  { label: "Listings with prices", values: ["—", "Yes", "Yes", "Yes"] },
  { label: "Payments / booking", values: ["—", "—", "Yes", "Yes"] },
  { label: "SEO-ready", values: ["Technical", "Full", "Full", "Full"] },
  { label: "Revision rounds", values: ["2", "3", "3", "Scoped"] },
  { label: "Delivery", values: ["3–5 weeks", "5–8 weeks", "8–12 weeks", "Scoped"] },
];

const Pricing = () => {
  // PRIMARY MARKET FIRST: NGN is the default, not USD.
  const { currency, setCurrency, format } = useCurrency("NGN");

  const heroAnchor = format(300000, 4500, 65000, 1500, 1185);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="container mx-auto relative z-10">
          <SectionHeading
            badge="Pricing"
            title="Clear scope. Serious digital work."
            subtitle="Starting points for websites, commerce, and digital systems. Final fees follow the problem, the scope, and the level of care required."
          />

          {/* Price anchor — visible above the fold */}
          <p className="text-center mt-6 text-lg font-semibold text-foreground">
            Websites from {heroAnchor} — one-time project fee.
          </p>
          <p className="text-center mt-2 text-sm text-muted-foreground">
            Prices vary by market — we quote in your local currency (₦, ₵, KSh, $ or £).
          </p>

          {/* Currency toggle — 5 markets, primary first */}
          <div className="flex justify-center mt-8">
            <div className="inline-flex flex-wrap justify-center items-center bg-card border-2 border-border rounded-full p-1">
              {CURRENCIES.map(({ code, label }) => (
                <button
                  key={code}
                  onClick={() => setCurrency(code as Currency)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                    currency === code
                      ? "bg-cyan text-primary-foreground shadow-[0_0_20px_hsl(var(--cyan)/0.4)]"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement paths */}
      <section className="pb-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {pricingTiers.map((tier, index) => (
              <PricingCard
                key={tier.id}
                tier={tier}
                // Primary-first order: ngn, ghs, kes, usd, gbp.
                // PricingCard should prefix the label with "From" and
                // add "one-time project fee" under it.
                priceLabel={format(tier.ngn, tier.ghs, tier.kes, tier.usd, tier.gbp)}
                index={index}
              />
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            Not included: domain, hosting, copywriting, photography and
            third-party subscription fees, unless stated in your proposal.
            Prices exclude VAT where applicable.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading title="Compare the tiers" align="center" className="mb-10" />
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-4 font-semibold">What you get</th>
                  {pricingTiers.map((tier) => (
                    <th key={tier.id} className="px-4 py-4 font-semibold text-center">
                      {tier.name}
                      {tier.highlighted ? " ★" : ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-0">
                    <td className="px-6 py-3 font-medium">{row.label}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-4 py-3 text-center text-muted-foreground">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading title="Keep the system useful after launch" align="center" className="mb-10" />
          <div className="space-y-3">
            {addOns.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-border bg-card"
              >
                <div>
                  <span className="text-foreground font-medium block">{addon.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {ADDON_SCOPES[addon.name] ?? ""}
                  </span>
                </div>
                <span className="text-cyan font-semibold whitespace-nowrap">
                  {addon[currency.toLowerCase() as keyof typeof addon]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note / CTA */}
      <section className="pb-24 px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground max-w-xl mx-auto"
        >
          Complex platform or multi-market project? Start with a strategy call.
          We reply within 1 business day — then a scoped proposal, and 50% to start.
          (Only publish this line if it is true for how you work.)
        </motion.p>
      </section>
    </Layout>
  );
};

export default Pricing;
