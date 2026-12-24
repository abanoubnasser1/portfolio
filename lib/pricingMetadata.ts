import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import { countryPricing, type Country } from "@/lib/pricingAr";

// Metadata for the Arabic pricing pages, with hreflang between Egypt, Saudi Arabia and the English page.
export function pricingMetadata(country: Country): Metadata {
  const c = countryPricing[country];
  return {
    title: { absolute: `${c.metaTitle} | أبانوب ناصر` },
    description: c.metaDescription,
    alternates: {
      canonical: c.path,
      languages: {
        "ar-EG": countryPricing.egypt.path,
        "ar-SA": countryPricing["saudi-arabia"].path,
        en: "/services",
        "x-default": "/services",
      },
    },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: c.path,
      type: "website",
      locale: c.locale,
      images: shareImages,
    },
  };
}
