// Package prices by currency. Visitors from Egypt see EGP, from Saudi Arabia SAR,
// and everyone else USD (see lib/visitorCurrency.ts for how the country is read).

export type Currency = "EGP" | "SAR" | "USD";

export const packagePrices: Record<string, Record<Currency, number>> = {
  logo: { EGP: 5000, SAR: 1500, USD: 500 },
  identity: { EGP: 15000, SAR: 4500, USD: 1500 },
  "brand-website": { EGP: 30000, SAR: 9000, USD: 3000 },
  packaging: { EGP: 4000, SAR: 1200, USD: 400 },
};

export const currencyNames: Record<Currency, string> = {
  EGP: "Egyptian Pounds",
  SAR: "Saudi Riyals",
  USD: "US Dollars",
};

export function currencyForCountry(country?: string | null): Currency {
  if (country === "EG") return "EGP";
  if (country === "SA") return "SAR";
  return "USD";
}

/** "5,000" for a package slug in the given currency, or undefined if unknown. */
export function formatPackagePrice(slug: string, currency: Currency) {
  const amount = packagePrices[slug]?.[currency];
  return amount === undefined ? undefined : amount.toLocaleString("en-US");
}
