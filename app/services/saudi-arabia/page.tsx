import ArabicPricing from "@/components/services/ArabicPricing";
import { pricingMetadata } from "@/lib/pricingMetadata";

export const metadata = pricingMetadata("saudi-arabia");

export default function SaudiPricingPage() {
  return <ArabicPricing country="saudi-arabia" />;
}
