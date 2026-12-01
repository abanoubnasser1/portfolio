// Case study content for each project page (/work/[slug]), keyed by project slug.
// Facts come from the project presentations; there are no invented metrics.

export interface CaseStudy {
  client: string;
  industry: string;
  location?: string;
  year?: string;
  services: string[];
  /** One-line summary shown under the title. */
  summary: string;
  challenge: string;
  idea: string;
  solution: string[];
  highlights: { title: string; text: string }[];
  palette?: { name: string; hex: string }[];
  deliverables: string[];
  /** id from lib/testimonials.ts */
  testimonialId?: string;
  /** Package to preselect on the quote page */
  quotePackage: "logo" | "identity" | "brand-website" | "packaging";
}

export const caseStudies: Record<string, CaseStudy> = {
  "AlSultanOmar-PremiumHoney": {
    client: "Al Sultan Omar",
    industry: "Premium honey & natural products",
    year: "2026",
    services: ["Brand identity", "Packaging", "Brand guidelines"],
    summary:
      "A heritage-rooted identity and label system that makes a premium honey line feel royal on the shelf.",
    challenge:
      "Al Sultan Omar offers a carefully selected range of honeys alongside nuts, royal jelly and black seed honey. In a category full of look-alike jars, the brand needed to signal prestige and authenticity at first glance, while still feeling at home in modern retail.",
    idea:
      "The name speaks of sultans, so the identity draws from the Ottoman world: royal manuscripts, the Tughra seal of the sultan, and the warm, natural richness of pure honey.",
    solution: [
      "The logo reinterprets the Ottoman Tughra, a historic symbol of authority, as a contemporary calligraphic mark. It keeps the flow and presence of the original while simplifying it for clarity at every size.",
      "On the shelf, each variety gets its own hexagonal, honeycomb-shaped label with a fine botanical engraving of its source plant, so the range reads as one family while every jar stays distinct.",
      "A palette of gold, linen silk and Ottoman ruby, with geometric patterns from Islamic architecture, carries the same sense of heritage into stationery, embossed print and the brand guidelines.",
    ],
    highlights: [
      { title: "Tughra-inspired mark", text: "Ottoman calligraphy, redrawn as a clean modern logo." },
      { title: "Honeycomb labels", text: "Hexagonal labels that echo the product itself." },
      { title: "Botanical engravings", text: "A unique illustration for every honey variety." },
      { title: "Guidelines book", text: "A complete system the team can apply consistently." },
    ],
    deliverables: [
      "Logo & variations",
      "Color palette & typography",
      "Pattern system",
      "Label system per variety",
      "Jar packaging",
      "Stationery",
      "Brand guidelines",
    ],
    testimonialId: "1",
    quotePackage: "identity",
  },

  "Q-West": {
    client: "Q West",
    industry: "Cafe & coffee roastery",
    services: ["Brand identity", "Packaging", "Environmental graphics"],
    summary:
      "A calm, memorable cafe identity built from a single idea: the sun setting over the water in the west.",
    challenge:
      "Q West opened in a crowded coffee scene and wanted a place where people come to slow down: less noise, more music. It needed a name-led identity that's instantly recognisable and works as well on a takeaway cup as on a shopfront.",
    idea:
      "The name stands for “Quality of the West”, and the west is where the sun sets over the sea. The Q is built from exactly that: a sun ring resting on a water wave.",
    solution: [
      "Two simple shapes, the Sun of West and the Water Wave, form the Q and become a flexible graphic language. The wave repeats as a pattern across cups, bags and walls.",
      "The palette is named after the moments the brand is about: Ocean, Caffe, Sunset and Latte, a mix of teal, deep coffee, warm orange and cream that feels relaxed rather than loud.",
      "The system was applied across cups, mugs, paper bags, signage and the cafe interior, so the mood carries through every touchpoint.",
    ],
    highlights: [
      { title: "Sun + wave Q", text: "A logo that tells the name's story in one shape." },
      { title: "Wave pattern", text: "A repeatable element for packaging and spaces." },
      { title: "Named palette", text: "Ocean, Caffe, Sunset, Latte." },
      { title: "Full rollout", text: "From cups to signage to interior details." },
    ],
    deliverables: [
      "Logo & symbol",
      "Brand pattern",
      "Color palette & typography",
      "Cups, mugs & bags",
      "Signage",
      "Interior applications",
    ],
    quotePackage: "identity",
  },

  "PAS-Architects": {
    client: "PAS Architects",
    industry: "Architecture & interior design",
    services: ["Brand identity", "Brand guidelines", "Site & digital applications"],
    summary:
      "A geometric, bilingual identity for a design studio whose name is its philosophy: Proportion, Art, Simplicity.",
    challenge:
      "PAS is a studio working across architectural, interior, landscape and furniture design. It needed an identity as considered as its buildings, one that works on a construction site, on social media and in Arabic and English.",
    idea:
      "PAS stands for Proportion, Art and Simplicity. The logo is built from the basic shapes of architecture (circle, square and triangle) to spell the studio's name and its values at once.",
    solution: [
      "The wordmark constructs each letter from pure geometry, with filled and outline versions so it can be bold on a hoarding or light on a business card.",
      "A focused palette of deep green and charcoal gives the studio a confident, grounded presence, with a clean bilingual typography system for Arabic and English.",
      "The identity was applied where architecture actually lives: site banners and hoardings, scaffolding wraps, workwear, merchandise and social media, all carrying the line “spaces worth living”.",
    ],
    highlights: [
      { title: "Geometric letters", text: "P, A and S built from circle, square and triangle." },
      { title: "Filled & outline", text: "Two weights for different surfaces." },
      { title: "Bilingual system", text: "Arabic and English typography that match." },
      { title: "On-site branding", text: "Hoardings, scaffolding and workwear." },
    ],
    deliverables: [
      "Logo (filled & outline)",
      "Color palette & typography",
      "Site hoardings & banners",
      "Workwear & merchandise",
      "Social media templates",
      "Brand guidelines",
    ],
    quotePackage: "identity",
  },

  "Corelink-technologies": {
    client: "Corelink Technologies",
    industry: "Enterprise technology integration",
    location: "Cairo, Egypt",
    year: "2025",
    services: ["Brand identity", "Digital & print applications"],
    summary:
      "A precise, approachable identity for an enterprise technology integrator, built around the idea of connection.",
    challenge:
      "Corelink implements and supports enterprise systems such as Microsoft Dynamics 365 for businesses. It needed to look as reliable as the systems it delivers, without feeling cold or generic like much of the B2B tech world.",
    idea:
      "Corelink connects business needs to the right solutions. The logo joins a chain link with the first letters of the name, C and O, so the mark literally reads as a connection.",
    solution: [
      "The C + O link symbol is drawn on a strict construction grid for a precise, engineered feel, and works on its own as an app icon or favicon.",
      "Deep navy and Tufts blue bring trust, with Emerald green as the signal of a live connection, paired with the Lama Sans family for clear, modern typography.",
      "The system was extended across presentations, posters, signage, ID cards and merchandise, under the line “Where business needs meet perfect solutions.”",
    ],
    highlights: [
      { title: "Link + C·O mark", text: "A symbol that means connection at a glance." },
      { title: "Grid-built logo", text: "Engineered proportions for a precise feel." },
      { title: "Emerald accent", text: "A single signal color on calm blues." },
      { title: "Lama Sans", text: "A clean, modern type family across the system." },
    ],
    deliverables: [
      "Logo & symbol",
      "Color palette & typography",
      "Presentation design",
      "Posters & signage",
      "ID cards & merchandise",
    ],
    quotePackage: "identity",
  },

  "Haifa-VeilsAndHijabs": {
    client: "Haifa",
    industry: "Veils & hijabs",
    services: ["Brand identity", "Pattern design", "Product applications"],
    summary:
      "An Arabic calligraphic identity for a modest fashion brand named after the Palestinian city of Haifa, with a logo shaped like the map of Palestine.",
    challenge:
      "Haifa specialises in veils and hijabs and takes its name from Haifa, the “Bride of Carmel” on the Palestinian coast. The brand wanted an identity that honours those roots with pride, while staying elegant and wearable for everyday fashion.",
    idea:
      "Let the name carry the homeland. The word “حيفا” is written in flowing Arabic calligraphy whose silhouette takes the shape of the map of Palestine, so the name and the land become one mark.",
    solution: [
      "The calligraphic letters of “حيفا” are drawn to follow the outline of the map of Palestine. The result is fluid and feminine like draped fabric, and strong enough to stand alone as a label, a print or a stamp on fabric.",
      "A deep burgundy and black palette, with tatreez-inspired motifs, connects the products to their cultural story without overwhelming them.",
      "The identity runs across woven labels, scarves, tote bags, business cards and printed fabric, so every piece carries a small part of Haifa.",
    ],
    highlights: [
      { title: "Map of Palestine", text: "حيفا written in the shape of the homeland." },
      { title: "Heritage patterns", text: "Motifs from tatreez and the keffiyeh." },
      { title: "Burgundy & black", text: "A rich, confident palette for fashion." },
      { title: "Made for products", text: "Labels, scarves, totes and prints." },
    ],
    deliverables: [
      "Arabic logo",
      "Pattern system",
      "Color palette & typography",
      "Woven labels & tags",
      "Bags & stationery",
    ],
    quotePackage: "identity",
  },

  "Honna-IslamicFashionBrand": {
    client: "Honna (هُنَّ)",
    industry: "Hijab & modest fashion",
    location: "Egypt",
    services: ["Logo design", "Color & typography", "Stationery"],
    summary:
      "A soft, distinctive logo for an Egyptian modest fashion brand, where the name and the hijab become one symbol.",
    challenge:
      "Honna offers hijabs, abayas, modest dresses and accessories with a focus on style, comfort and modesty. It needed a mark that speaks directly to women and stays recognisable on tags, bags and social media.",
    idea:
      "“هُنَّ” means “they” (feminine) in Arabic. The symbol merges the letterforms of the name with the silhouette of a woman wearing a hijab, so the brand and its audience share one shape.",
    solution: [
      "The round, enclosed symbol is calm and protective, and pairs with a bilingual wordmark in Arabic and English.",
      "A palette from deep navy to purple, orchid and blush gives the brand warmth and maturity, set in Patron for Latin text with a matching Arabic typeface.",
      "The logo was applied to hang tags, shopping bags, mugs and a full stationery set.",
    ],
    highlights: [
      { title: "Name + silhouette", text: "هُنَّ and the hijab drawn as one mark." },
      { title: "Bilingual wordmark", text: "Arabic and English, side by side." },
      { title: "Soft purple palette", text: "Warm, feminine and mature." },
      { title: "Retail-ready", text: "Hang tags, bags and stationery." },
    ],
    palette: [
      { name: "Midnight", hex: "#181838" },
      { name: "Plum", hex: "#3C2662" },
      { name: "Orchid", hex: "#934E8D" },
      { name: "Blush", hex: "#EBD4E1" },
    ],
    deliverables: ["Logo & symbol", "Color palette", "Typography", "Hang tags & bags", "Stationery"],
    quotePackage: "logo",
  },

  "Zelal-HomeDecorAndFurniture": {
    client: "Zelal",
    industry: "Home decor & furniture",
    services: ["Brand identity", "Packaging", "E-commerce applications"],
    summary:
      "A warm, minimal identity for a home decor brand named after the quiet beauty of shadows.",
    challenge:
      "Zelal sells refined furniture and home accessories, online and in person. Its name, from the Arabic “ظلال” (shadows, shades), promised calm and warmth, and the identity needed to deliver that feeling on a website, a delivery box and a business card alike.",
    idea:
      "Three ideas in one simple shape: shadows, home and the letter Z. Layered roof lines cast shadows on each other, forming a house and a Z at the same time.",
    solution: [
      "Explored through five directions (simple, abstract, Arabic soul, pictorial, independent), the final mark is a clean, layered house that holds up from a favicon to a storefront.",
      "A palette of tawny, cedar brown and bone, inspired by wood and natural light, gives the brand a warm, crafted feel.",
      "The system extends to shipping boxes with patterned tape, stationery with wax seals, and an e-commerce site design where the products take centre stage.",
    ],
    highlights: [
      { title: "Shadow · Home · Z", text: "Three meanings in one layered mark." },
      { title: "Warm wood palette", text: "Tawny, cedar and bone." },
      { title: "Unboxing moment", text: "Branded boxes and patterned tape." },
      { title: "E-commerce ready", text: "Applied to an online store design." },
    ],
    deliverables: [
      "Logo & variations",
      "Color palette & typography",
      "Shipping packaging",
      "Stationery",
      "E-commerce UI concept",
    ],
    quotePackage: "brand-website",
  },

  "PlanB-BurgerRestaurant": {
    client: "Plan B",
    industry: "Burger restaurant",
    services: ["Brand identity", "Packaging", "Uniforms & signage"],
    summary:
      "A bold, playful burger brand where the letter B is the burger.",
    challenge:
      "Plan B needed a fast food identity with personality: something people remember after one meal, that looks great on a paper bag and makes the brand easy to spot from across the street.",
    idea:
      "Make the B a burger. Stacked like a bun, patty and toppings, the letter becomes the logo, the icon and the whole brand's sense of humour.",
    solution: [
      "The wordmark pairs the burger B with a bold, vintage-inspired typeface for a hand-crafted, approachable feel, in both Arabic and English.",
      "A warm palette of green, mustard, burgundy and red is taken straight from the ingredients of a burger, set on cream.",
      "The identity was rolled out across burger wraps, fries boxes, takeaway bags, cups, signage and staff uniforms and aprons.",
    ],
    highlights: [
      { title: "B = burger", text: "The letter itself is stacked like a burger." },
      { title: "Ingredient palette", text: "Colors taken from the food." },
      { title: "Vintage type", text: "Bold, warm and hand-crafted." },
      { title: "Full takeaway kit", text: "Wraps, boxes, bags, cups and uniforms." },
    ],
    deliverables: [
      "Logo & icon",
      "Color palette & typography",
      "Packaging suite",
      "Uniforms & aprons",
      "Signage",
    ],
    quotePackage: "identity",
  },
};

export const getCaseStudy = (slug: string) => caseStudies[slug];
