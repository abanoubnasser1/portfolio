import { headers } from "next/headers";
import { currencyForCountry, type Currency } from "@/lib/currency";

// Vercel adds the visitor's country (ISO code, e.g. "EG", "SA") to every request.
// Local development has no such header, so it shows EGP there.
export async function getVisitorCurrency(): Promise<Currency> {
  const country = (await headers()).get("x-vercel-ip-country");
  if (!country && process.env.NODE_ENV === "development") return "EGP";
  return currencyForCountry(country);
}
