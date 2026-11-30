const SITE = "https://abanoubnasser.com";

export default function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: "Abanoub Nasser",
        alternateName: "أبانوب ناصر",
        jobTitle: "Brand Designer",
        url: SITE,
        image: `${SITE}/content/profile1.png`,
        sameAs: [
          "https://www.behance.net/abanoubnasser",
          "https://instagram.com/abanoubnasser_",
        ],
        knowsAbout: [
          "Brand Identity",
          "Logo Design",
          "Packaging Design",
          "Visual Identity Systems",
          "Website Design",
          "Web Development",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Mansoura University, Faculty of Engineering",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE}/#service`,
        name: "Abanoub Nasser — Brand & Web Design",
        url: SITE,
        image: `${SITE}/og-image.png`,
        email: "contact@abanoubnasser.com",
        founder: { "@id": `${SITE}/#person` },
        priceRange: "EGP 4,000 – 30,000+",
        currenciesAccepted: "EGP",
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Place", name: "Gulf Cooperation Council" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Design services",
          itemListElement: [
            ["Logo Design", 5000],
            ["Brand Identity", 15000],
            ["Brand + Website", 30000],
            ["Packaging Design", 4000],
          ].map(([name, price]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: price,
              priceCurrency: "EGP",
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Abanoub Nasser",
        inLanguage: "en",
        publisher: { "@id": `${SITE}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
