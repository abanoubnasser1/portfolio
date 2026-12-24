export const SITE = "https://abanoubnasser.com";

// Default picture when a page is shared on LinkedIn, WhatsApp or Facebook.
// A page that sets its own `openGraph` loses the one from app/layout.tsx, so it
// has to include this again.
export const shareImages = [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Abanoub Nasser — Brand Designer" }];

// Structured data: the page's place in the site, shown by Google above the title.
export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}
