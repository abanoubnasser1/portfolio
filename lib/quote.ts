import type { Currency } from "./currency";

// Questions for the quick quote request (/quote).
// The same list builds the Google Form (scripts/build-google-form-script.ts).

export type QuoteFieldType = "short_text" | "long_text" | "tel" | "single_choice" | "multi_choice";

export interface QuoteField {
  id: string;
  labelEn: string;
  labelAr: string;
  short: string; // used in the summary and WhatsApp message
  type: QuoteFieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  /** Only asked when one of these packages is selected. Omit to always ask. */
  packages?: string[];
  /** Options to hide for a given package (e.g. "Website" when it's already included). */
  hiddenOptions?: Record<string, string[]>;
}

export const quotePackages = [
  { slug: "logo", name: "Logo Design" },
  { slug: "identity", name: "Brand Identity" },
  { slug: "brand-website", name: "Brand + Website" },
  { slug: "packaging", name: "Packaging Design" },
] as const;

export const NOT_SURE = "Not sure yet";

export const packageNameFromSlug = (slug?: string) =>
  quotePackages.find((p) => p.slug === slug)?.name;

const LOGO = "Logo Design";
const IDENTITY = "Brand Identity";
const WEBSITE = "Brand + Website";
const PACKAGING = "Packaging Design";

/** Questions that only appear for specific packages, shown after "Where is your brand now?". */
const packageFields: QuoteField[] = [
  // Logo + Brand Identity
  {
    id: "logo_type",
    short: "Logo type",
    labelEn: "What kind of logo do you prefer?",
    labelAr: "تحب اللوجو يبقى شكله إيه؟",
    type: "single_choice",
    required: true,
    options: ["Name only (wordmark)", "Symbol only", "Name + symbol", "Not sure"],
    packages: [LOGO, IDENTITY],
  },
  {
    id: "logo_usage",
    short: "Used on",
    labelEn: "Where will the logo be used most?",
    labelAr: "اللوجو هيتستخدم فين أكتر؟",
    type: "multi_choice",
    options: ["Social media", "Shop sign", "Packaging", "Website / app", "Printed materials"],
    packages: [LOGO, IDENTITY],
  },
  {
    id: "colors",
    short: "Colors",
    labelEn: "Colors you like, or want to avoid",
    labelAr: "ألوان بتحبها أو مش عايزها",
    type: "short_text",
    placeholder: "e.g. earthy tones, no red",
    packages: [LOGO, IDENTITY],
  },
  // Brand Identity only
  {
    id: "inspiration",
    short: "Brands they like",
    labelEn: "Brands whose look you like",
    labelAr: "براندات بتحب شكلها",
    type: "short_text",
    placeholder: "Names or links",
    packages: [IDENTITY],
  },
  {
    id: "competitors",
    short: "Competitors",
    labelEn: "Your main competitors",
    labelAr: "مين منافسينك؟",
    type: "short_text",
    packages: [IDENTITY],
  },
  // Brand + Website
  {
    id: "pages",
    short: "Website pages",
    labelEn: "How many pages do you need?",
    labelAr: "محتاج كام صفحة تقريبًا؟",
    type: "single_choice",
    required: true,
    options: ["1 page (landing page)", "2–5 pages", "6–10 pages", "Not sure"],
    packages: [WEBSITE],
  },
  {
    id: "domain",
    short: "Domain",
    labelEn: "Do you have a domain name?",
    labelAr: "عندك دومين؟",
    type: "single_choice",
    options: ["Yes", "No, I need one", "Not sure"],
    packages: [WEBSITE],
  },
  {
    id: "content_ready",
    short: "Content",
    labelEn: "Are your texts and photos ready?",
    labelAr: "الكلام والصور جاهزين؟",
    type: "single_choice",
    options: ["Yes, ready", "Some of it", "No, I need help"],
    packages: [WEBSITE],
  },
  {
    id: "ecommerce",
    short: "Sell online",
    labelEn: "Do you want to sell online?",
    labelAr: "محتاج تبيع أونلاين؟",
    type: "single_choice",
    required: true,
    options: ["Yes, an online store", "No, just a showcase", "Maybe later"],
    packages: [WEBSITE],
  },
  // Packaging
  {
    id: "product_count",
    short: "Products",
    labelEn: "How many products need packaging?",
    labelAr: "كام منتج محتاج تغليف؟",
    type: "single_choice",
    required: true,
    options: ["1 product", "2–3 products", "4–10 products", "10+"],
    packages: [PACKAGING],
  },
  {
    id: "packaging_type",
    short: "Packaging type",
    labelEn: "What type of packaging?",
    labelAr: "نوع التغليف إيه؟",
    type: "multi_choice",
    required: true,
    options: ["Box", "Bag / pouch", "Label / sticker", "Jar / bottle", "Other"],
    packages: [PACKAGING],
  },
  {
    id: "printer",
    short: "Printer",
    labelEn: "Do you have a printer?",
    labelAr: "عندك مطبعة ولا محتاج ترشيح؟",
    type: "single_choice",
    options: ["Yes, I have one", "I need a recommendation"],
    packages: [PACKAGING],
  },
  {
    id: "quantity",
    short: "Quantity",
    labelEn: "Approximate quantity per order",
    labelAr: "الكمية التقريبية في الطلبية",
    type: "short_text",
    placeholder: "e.g. 1,000 pieces",
    packages: [PACKAGING],
  },
  // Not sure yet
  {
    id: "need",
    short: "What they need",
    labelEn: "Tell me what you need",
    labelAr: "احكيلي محتاج إيه",
    type: "long_text",
    required: true,
    packages: [NOT_SURE],
  },
];

// Budget ranges scale with each currency's package prices (lib/currency.ts).
// The currency is part of the answer, so it is clear in WhatsApp and the sheet.
const budgetRanges: Record<Currency, string[]> = {
  EGP: ["Under 10,000 EGP", "10,000 – 20,000 EGP", "20,000 – 40,000 EGP", "40,000+ EGP"],
  SAR: ["Under 3,000 SAR", "3,000 – 6,000 SAR", "6,000 – 12,000 SAR", "12,000+ SAR"],
  USD: ["Under 1,000 USD", "1,000 – 2,000 USD", "2,000 – 4,000 USD", "4,000+ USD"],
};
const currencyAr: Record<Currency, string> = { EGP: "بالجنيه", SAR: "بالريال", USD: "بالدولار" };
const phoneExample: Record<Currency, string> = {
  EGP: "01xxxxxxxxx",
  SAR: "05xxxxxxxx",
  USD: "With country code, e.g. +971 5x xxx xxxx",
};

function localize(f: QuoteField, currency: Currency): QuoteField {
  if (f.id === "budget")
    return {
      ...f,
      labelEn: `${f.labelEn} (${currency})`,
      labelAr: `${f.labelAr} (${currencyAr[currency]})`,
      options: [...budgetRanges[currency], NOT_SURE],
    };
  if (f.id === "phone") return { ...f, placeholder: phoneExample[currency] };
  return f;
}

/** Fields to show for the selected package, with options filtered for that package. */
export function visibleQuoteFields(selectedPackage?: string, currency: Currency = "EGP"): QuoteField[] {
  return quoteFields
    .map((f) => localize(f, currency))
    .filter((f) => !f.packages || (selectedPackage && f.packages.includes(selectedPackage)))
    .map((f) => {
      const hidden = selectedPackage ? f.hiddenOptions?.[selectedPackage] : undefined;
      return hidden ? { ...f, options: f.options?.filter((o) => !hidden.includes(o)) } : f;
    });
}

export const quoteFields: QuoteField[] = [
  {
    id: "package",
    short: "Package",
    labelEn: "Which package are you interested in?",
    labelAr: "أنهي باقة مهتم بيها؟",
    type: "single_choice",
    required: true,
    options: [...quotePackages.map((p) => p.name), NOT_SURE],
  },
  {
    id: "name",
    short: "Name",
    labelEn: "Your name",
    labelAr: "اسمك",
    type: "short_text",
    required: true,
  },
  {
    id: "business_name",
    short: "Business",
    labelEn: "Business / brand name",
    labelAr: "اسم البيزنس أو البراند",
    type: "short_text",
    required: true,
  },
  {
    id: "business_type",
    short: "Industry",
    labelEn: "What does your business do?",
    labelAr: "البيزنس بتاعك بيعمل إيه؟",
    type: "short_text",
    required: true,
    placeholder: "e.g. specialty coffee shop in Cairo",
  },
  {
    id: "stage",
    short: "Brand stage",
    labelEn: "Where is your brand now?",
    labelAr: "البراند بتاعك فين دلوقتي؟",
    type: "single_choice",
    required: true,
    options: [
      "Starting from scratch",
      "Have a logo, need a full identity",
      "Have a brand, need a refresh",
    ],
  },
  ...packageFields,
  {
    id: "extras",
    short: "Extras",
    labelEn: "Anything else you need?",
    labelAr: "محتاج حاجة تانية؟",
    type: "multi_choice",
    options: [
      "Social media designs",
      "Website",
      "Packaging",
      "Printed materials",
      "Menu design",
    ],
    hiddenOptions: {
      [WEBSITE]: ["Website"],
      [PACKAGING]: ["Packaging"],
    },
  },
  {
    id: "timeline",
    short: "Timeline",
    labelEn: "When do you need it?",
    labelAr: "محتاجه إمتى؟",
    type: "single_choice",
    required: true,
    options: ["As soon as possible", "Within a month", "Within 2–3 months", "Flexible"],
  },
  {
    id: "budget",
    short: "Budget",
    labelEn: "Your budget",
    labelAr: "الميزانية",
    type: "single_choice",
    required: true,
    // Options and currency come from the visitor's country: see localize().
  },
  {
    id: "phone",
    short: "WhatsApp",
    labelEn: "WhatsApp number",
    labelAr: "رقم الواتساب",
    type: "tel",
    required: true,
  },
  {
    id: "notes",
    short: "Notes",
    labelEn: "Anything you'd like me to know?",
    labelAr: "أي تفاصيل تحب أعرفها؟",
    type: "long_text",
  },
];
