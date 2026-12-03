import { useState } from "react";

// PRIMARY MARKET: Nigeria + Ghana — NGN and GHS come first in the toggle.
// SECONDARY MARKETS: Kenya (KES), US (USD), UK (GBP).
export type Currency = "NGN" | "GHS" | "KES" | "USD" | "GBP";

export const CURRENCIES: { code: Currency; label: string; symbol: string }[] = [
  { code: "NGN", label: "NGN (₦)", symbol: "₦" },
  { code: "GHS", label: "GHS (₵)", symbol: "GH₵" },
  { code: "KES", label: "KES (KSh)", symbol: "KES " },
  { code: "USD", label: "USD ($)", symbol: "$" },
  { code: "GBP", label: "GBP (£)", symbol: "£" },
];

export const useCurrency = (initial: Currency = "NGN") => {
  const [currency, setCurrency] = useState<Currency>(initial);

  // Primary-market prices first (ngn, ghs), then secondary (kes, usd, gbp).
  // Pass the tier's figures in this order.
  const format = (
    ngn: number | null,
    ghs: number | null,
    kes: number | null,
    usd: number | null,
    gbp: number | null
  ): string => {
    const values: Record<Currency, number | null> = {
      NGN: ngn,
      GHS: ghs,
      KES: kes,
      USD: usd,
      GBP: gbp,
    };
    const symbol: Record<Currency, string> = {
      NGN: "₦",
      GHS: "GH₵",
      KES: "KES ",
      USD: "$",
      GBP: "£",
    };
    const value = values[currency];
    if (value === null || value === undefined) return "Custom Quote";
    return `${symbol[currency]}${value.toLocaleString()}`;
  };

  const toggle = () =>
    setCurrency((c) => {
      const order: Currency[] = ["NGN", "GHS", "KES", "USD", "GBP"];
      return order[(order.indexOf(c) + 1) % order.length];
    });

  return { currency, setCurrency, toggle, format, currencies: CURRENCIES };
};
