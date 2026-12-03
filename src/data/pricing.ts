// Central pricing data — Nosyra Digital.
// PRIMARY MARKET: Nigeria + Ghana (prices shown first, in NGN / GHS).
// SECONDARY MARKETS: Kenya, US, UK (shown via the currency toggle).
// Prices are starting points. Final scope is confirmed after discovery,
// and every client is quoted in THEIR local currency.
//
// Market bands — CORRECTED 3 Dec 2026 after market research
// (research: workspace/research_notes/nigeria-ghana-web-design-market-pricing-20261203-0758/report.md).
// My first rewrite ($750 / $1,800 / $3,500) was STILL above the market.
// Market reality: Nigeria standard 10-12pp site ₦300-750k, Ghana GHS 3,500-9,500;
// e-commerce/booking Nigeria ₦500k-1.8m, Ghana GHS 6,000-18,000.
// REDUCED AGAIN 3 Dec 2026 at user's request ("reduce my general prices a bit").
// Nosyra now sits in the UPPER-MIDDLE of the market — above the cheap end,
// below the top end, so price is not the objection:
//   West Africa (NG + GH) — Launch ₦300k / GHS 4,500; Growth ₦550k / GHS 7,000;
//                            Commerce ₦950k / GHS 12,000
//   Kenya               — Launch KES 65,000 / Growth KES 95,000 / Commerce KES 180,000
//                         (CORRECTED 3 Dec 2026: Kenya agency standard basic KES 50-65k,
//                         standard KES 70-95k, e-commerce KES 120-250k — my $900/$2,200/$4,000
//                         was far too high for Kenya. US/UK kept: US standard $6,000-15,000,
//                         UK standard £3,000-8,000, so $4,000 / £3,160 Growth is actually LOW there.)
//   US + UK             — $1,500 / $4,000 / $8,500 (the old prices, kept)
//
// Exchange rates used (research FX basis, 2-3 Dec 2026):
//   $1 = ₦1,370 | $1 = GH₵11.83 | $1 = KES 130 | $1 = £0.79

export interface PricingTier {
  id: string;
  name: string;
  // Primary market — Nigeria + Ghana
  ngn: number | null;
  ghs: number | null;
  // Secondary markets
  usd: number | null; // US price (also the base for conversion)
  kes: number | null; // Kenya price
  gbp: number | null; // UK price
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Launch",
    // Primary: ₦300,000 / GHS 4,500 (market: NG ₦150-350k, GH GHS 3,500-6,500)
    ngn: 300000,
    ghs: 4500,
    // Secondary: Kenya KES 65,000, US $1,500, UK £1,185
    usd: 1500,
    kes: 65000,
    gbp: 1185,
    description: "A focused, conversion-ready website for a serious business.",
    features: [
      "Up to 6 custom pages",
      "Strategy and sitemap",
      "Mobile-first custom design",
      "Lead capture and analytics",
      "Technical SEO foundation",
      "2 revision rounds",
      "3–5 week delivery",
    ],
    ctaLabel: "Plan a Launch Site",
  },
  {
    id: "business",
    name: "Growth",
    // Primary: ₦550,000 / GHS 7,000 (market: NG ₦300-750k, GH GHS 3,500-9,500)
    ngn: 550000,
    ghs: 7000,
    // Secondary: Kenya KES 95,000, US $4,000, UK £3,160
    usd: 4000,
    kes: 95000,
    gbp: 3160,
    description: "A complete digital presence built to support growth.",
    features: [
      "Up to 12 custom pages",
      "Messaging and content direction",
      "Custom CMS or blog",
      "SEO-ready service architecture",
      "Analytics and conversion setup",
      "3 revision rounds",
      "5–8 week delivery",
    ],
    highlighted: true,
    ctaLabel: "Choose Growth",
  },
  {
    id: "ecommerce",
    name: "Commerce",
    // Primary: ₦950,000 / GHS 12,000 (market: NG ₦500k-1.8m, GH GHS 6,000-18,000)
    ngn: 950000,
    ghs: 12000,
    // Secondary: Kenya KES 180,000, US $8,500, UK £6,715
    usd: 8500,
    kes: 180000,
    gbp: 6715,
    description: "A premium commerce or booking experience with the systems behind it.",
    features: [
      "Custom product or booking flows",
      "Payments and third-party integrations",
      "Customer or order dashboard",
      "Mobile conversion optimisation",
      "QA, launch, and handover",
      "3 revision rounds",
      "8–12 week delivery",
    ],
    ctaLabel: "Build a Commerce System",
  },
  {
    id: "custom",
    name: "Platform",
    ngn: null,
    ghs: null,
    usd: null,
    kes: null,
    gbp: null,
    description: "For multi-market platforms, portals, and complex digital products.",
    features: [
      "Discovery and technical planning",
      "Custom product or admin systems",
      "Multi-currency and multi-market support",
      "Ongoing optimisation options",
      "Scoped after a strategy call",
    ],
    ctaLabel: "Discuss a Platform",
  },
];

export interface AddOn {
  name: string;
  // Primary market
  ngn: string;
  ghs: string;
  // Secondary markets
  usd: string;
  kes: string;
  gbp: string;
}

export const addOns: AddOn[] = [
  {
    name: "Growth and optimisation retainer",
    ngn: "From ₦40,000/mo",
    ghs: "From GH₵400/mo",
    usd: "From $1,500/mo",
    kes: "From KES 12,500/mo",
    gbp: "From £1,185/mo",
  },
  {
    name: "Brand strategy and identity",
    ngn: "From ₦350,000",
    ghs: "From GH₵3,500",
    usd: "From $2,500",
    kes: "From KES 65,000",
    gbp: "From £1,975",
  },
  {
    name: "Content and SEO system",
    ngn: "From ₦80,000/mo",
    ghs: "From GH₵1,500/mo",
    usd: "From $1,200",
    kes: "From KES 35,000/mo",
    gbp: "From £948",
  },
  {
    name: "Custom integration or dashboard",
    ngn: "From ₦400,000",
    ghs: "From GH₵4,000",
    usd: "From $2,000",
    kes: "From KES 80,000",
    gbp: "From £1,580",
  },
];

// What each market actually pays (for sales calls — do NOT publish this):
//   JIL Luxury Homes (Ghana): Growth at GHS 7,000 (~$592) — reduced again
//   3 Dec 2026. NOT $4,000, NOT GH₵27,000, NOT GHS 8,000.
//   Kenya construction leads: Growth at KES 95,000 (~$736) — corrected 3 Dec 2026,
//   was KES 286,000 in the first rewrite (far too high for Kenya).
//   US / UK leads: Growth at $4,000 / £3,160 — the old price, kept.
