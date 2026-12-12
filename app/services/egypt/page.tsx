import ArabicPricing from "@/components/services/ArabicPricing";
import { pricingMetadata } from "@/lib/pricingMetadata";

export const metadata = pricingMetadata("egypt");

export default function EgyptPricingPage() {
  return <ArabicPricing country="egypt" />;
}
