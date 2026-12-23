import { formatPackagePrice, type Currency } from "@/lib/currency";
import type { FaqItem } from "@/lib/pricingAr";

// FAQ on the English services page; same facts as the Arabic pages (lib/pricingAr.ts).
export function englishFaq(currency: Currency): FaqItem[] {
  const price = (slug: string) => `${formatPackagePrice(slug, currency)} ${currency}`;
  return [
    {
      q: "How much does a logo cost?",
      a: `Logo design starts from ${price("logo")}. That covers 2 initial concepts, color and mono versions, and 3 revision rounds. After a short call I confirm the final price, and it stays fixed.`,
    },
    {
      q: "How much does a full brand identity cost?",
      a: `A complete brand identity starts from ${price("identity")} and includes the logo, colors, typography, brand elements, a guidelines PDF and social media templates. With a website, it starts from ${price("brand-website")}.`,
    },
    {
      q: "How do payment and the deposit work?",
      a: "You pay a deposit to start and the rest when the final files are delivered. Larger projects can be split into payments tied to each stage. The exact amounts and dates are in your quote, so you approve them before any work starts. Payment is by bank transfer, or InstaPay inside Egypt.",
    },
    {
      q: "What files do I get, and who owns the design?",
      a: "You get final files for digital and print, such as PNG, JPEG, SVG and PDF. Once the project is fully paid, full rights to the final design are yours.",
    },
    {
      q: "What's the difference between a logo and a brand identity?",
      a: "The logo is the mark itself. The identity is everything around it: colors, typography, patterns and the rules for using them, so your brand looks the same on social media, print and packaging.",
    },
    {
      q: "How long does it take?",
      a: "A logo takes 7–10 days, a full brand identity 2–3 weeks, and an identity with a website 4–6 weeks.",
    },
    {
      q: "Can you design in both Arabic and English?",
      a: "Yes. I design the Arabic and English names together from the start, so they look balanced and clearly belong to the same brand.",
    },
    {
      q: "Do you work with clients outside Egypt?",
      a: "Yes, everything happens remotely: a video call at the start, updates on WhatsApp, and final files delivered online. I work with clients in Egypt, Saudi Arabia and the Gulf.",
    },
  ];
}
