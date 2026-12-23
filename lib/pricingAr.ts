// Arabic pricing pages for Egypt (/services/egypt) and Saudi Arabia (/services/saudi-arabia).
// Each page targets the price searches clients in that country actually type.

export type Country = "egypt" | "saudi-arabia";

export interface ArabicPackage {
  slug: string; // matches quotePackages in lib/quote.ts
  name: string;
  timeline: string;
  description: string;
  includes: string[];
  featured?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CountryPricing {
  country: Country;
  path: string;
  locale: string; // og locale
  hreflang: string;
  currency: "EGP" | "SAR";
  currencyLabel: string;
  prices: Record<string, number>;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  workTitle: string;
  faq: FaqItem[];
  otherLabel: string;
}

export const arabicPackages: ArabicPackage[] = [
  {
    slug: "logo",
    name: "تصميم لوجو",
    timeline: "7–10 أيام",
    description: "شعار مميز للأنشطة التي تحتاج إلى انطلاقة سريعة.",
    includes: ["مفهومان مبدئيان", "اللوجو الأساسي ونسخ بديلة منه", "نسخ بالألوان وبالأبيض والأسود", "3 جولات تعديل"],
  },
  {
    slug: "identity",
    name: "هوية بصرية كاملة",
    timeline: "2–3 أسابيع",
    description: "نظام بصري كامل يستخدمه فريقك في كل مكان.",
    includes: [
      "كل ما في باقة اللوجو",
      "الألوان والخطوط",
      "عناصر ونقوش خاصة بالبراند",
      "دليل استخدام الهوية (PDF)",
      "قوالب سوشيال ميديا",
    ],
  },
  {
    slug: "brand-website",
    name: "هوية بصرية + موقع",
    timeline: "4–6 أسابيع",
    description: "هوية وموقع يُصمَّمان ويُبنيان معًا.",
    includes: [
      "كل ما في باقة الهوية البصرية",
      "موقع متجاوب حتى 5 صفحات",
      "إعداد SEO أساسي",
      "ربط الدومين والاستضافة",
      "شهر دعم بعد التسليم",
    ],
    featured: true,
  },
  {
    slug: "packaging",
    name: "تصميم تغليف",
    timeline: "لكل منتج",
    description: "عبوة تلفت النظر على الرف وتبيع منتجك.",
    includes: ["تصميم العبوة والليبل", "ملفات جاهزة للطباعة", "موكاب ثلاثي الأبعاد", "التنسيق مع المطبعة"],
  },
];

export const countryPricing: Record<Country, CountryPricing> = {
  egypt: {
    country: "egypt",
    path: "/services/egypt",
    locale: "ar_EG",
    hreflang: "ar-EG",
    currency: "EGP",
    currencyLabel: "جنيه",
    prices: { logo: 5000, identity: 15000, "brand-website": 30000, packaging: 4000 },
    metaTitle: "أسعار تصميم اللوجو والهوية البصرية في مصر 2027",
    metaDescription:
      "أسعار تصميم اللوجو والهوية البصرية والمواقع في مصر: لوجو من 5,000 جنيه، هوية بصرية كاملة من 15,000 جنيه. باقات واضحة وسعر ثابت قبل البدء.",
    eyebrow: "الخدمات والأسعار · مصر",
    title: "أسعار تصميم اللوجو والهوية البصرية في مصر",
    intro:
      "أربع باقات واضحة، والأسعار بتبدأ من 4,000 جنيه. بعد مكالمة قصيرة بتاخد سعر نهائي ثابت، فتعرف هتدفع كام بالظبط قبل ما نبدأ. بشتغل أونلاين مع أصحاب المشاريع في كل محافظات مصر.",
    workTitle: "شغل لبراندات في مصر والخليج",
    faq: [
      {
        q: "بكام تصميم اللوجو في مصر؟",
        a: "تصميم اللوجو عندي بيبدأ من 5,000 جنيه، وفيه فكرتين في الأول، ونسخ بالألوان وبالأبيض والأسود، و3 مرات تعديل. بعد مكالمة قصيرة أفهم فيها مشروعك بقولك السعر النهائي، وبيفضل ثابت من غير مفاجآت.",
      },
      {
        q: "بكام الهوية البصرية الكاملة؟",
        a: "الهوية البصرية الكاملة بتبدأ من 15,000 جنيه، وفيها اللوجو والألوان والخطوط وعناصر البراند ودليل الاستخدام وتصميمات جاهزة للسوشيال ميديا. ولو محتاج موقع كمان، باقة الهوية + الموقع بتبدأ من 30,000 جنيه.",
      },
      {
        q: "الدفع والعربون بيبقوا إزاي؟",
        a: "بتدفع عربون في الأول، والباقي عند تسليم الملفات النهائية. ولو المشروع كبير، ممكن يتقسم على دفعات مع كل مرحلة. المبالغ والمواعيد بتبقى مكتوبة في عرض السعر، فبتوافق عليها قبل ما نبدأ. والدفع بإنستاباي أو تحويل بنكي.",
      },
      {
        q: "هستلم ملفات إيه؟ وحقوق التصميم بتبقى لمين؟",
        a: "بتستلم ملفات نهائية للديجيتال والطباعة، زي PNG وJPEG وSVG وPDF. وبعد ما تدفع المبلغ كامل، كل حقوق التصميم النهائي بتبقى ليك.",
      },
      {
        q: "إيه الفرق بين اللوجو والهوية البصرية؟",
        a: "اللوجو هو العلامة نفسها. الهوية البصرية هي كل اللي حواليه: الألوان والخطوط والعناصر، وإزاي تستخدمهم في السوشيال والمطبوعات والتغليف، عشان البراند يبان بنفس الشكل في كل حتة.",
      },
      {
        q: "التصميم بياخد قد إيه؟",
        a: "اللوجو من 7 لـ 10 أيام، والهوية البصرية الكاملة من أسبوعين لـ 3 أسابيع، والهوية مع الموقع من 4 لـ 6 أسابيع.",
      },
      {
        q: "ينفع لوجو بالعربي والإنجليزي؟",
        a: "أيوه. بصمم الاسم العربي والإنجليزي مع بعض من الأول، عشان يبانوا من نفس العيلة ومتوازنين.",
      },
      {
        q: "بتشتغل مع عملاء برة المنصورة؟",
        a: "أيوه، الشغل كله أونلاين: مكالمة فيديو في الأول، ومتابعة على واتساب، والملفات النهائية بتوصلك أونلاين. عندي عملاء في القاهرة ومحافظات تانية وفي الخليج.",
      },
    ],
    otherLabel: "من السعودية؟ شوف الأسعار بالريال",
  },
  "saudi-arabia": {
    country: "saudi-arabia",
    path: "/services/saudi-arabia",
    locale: "ar_SA",
    hreflang: "ar-SA",
    currency: "SAR",
    currencyLabel: "ريال",
    prices: { logo: 1500, identity: 4500, "brand-website": 9000, packaging: 1200 },
    metaTitle: "تصميم شعار وهوية بصرية في السعودية | الأسعار بالريال",
    metaDescription:
      "تصميم شعار وهوية بصرية ومواقع لأصحاب الأعمال في السعودية: شعار من 1,500 ريال، هوية بصرية كاملة من 4,500 ريال. خبرة مع وكالة سعودية، وعمل عن بُعد بالكامل.",
    eyebrow: "الخدمات والأسعار · السعودية",
    title: "تصميم شعار وهوية بصرية في السعودية",
    intro:
      "أربع باقات واضحة بأسعار تبدأ من 1,200 ريال، لأصحاب الأعمال في الرياض وجدة والدمام وكل مدن المملكة. عملت كمصمم أول في وكالة سعودية على هويات لعملاء سعوديين وخليجيين، وكل مشروع يأخذ سعرًا نهائيًا ثابتًا قبل البدء.",
    workTitle: "أعمال لعلامات في السعودية والخليج ومصر",
    faq: [
      {
        q: "كم سعر تصميم الشعار في السعودية؟",
        a: "يبدأ تصميم الشعار من 1,500 ريال، ويشمل مفهومين مبدئيين ونسخًا بالألوان وبالأبيض والأسود و3 جولات تعديل. يتحدد السعر النهائي بعد مكالمة قصيرة ويبقى ثابتًا.",
      },
      {
        q: "كم سعر الهوية البصرية الكاملة؟",
        a: "تبدأ الهوية البصرية الكاملة من 4,500 ريال، وتشمل الشعار والألوان والخطوط وعناصر العلامة ودليل استخدام الهوية وقوالب السوشيال ميديا. وباقة الهوية مع الموقع تبدأ من 9,000 ريال.",
      },
      {
        q: "كيف يتم الدفع والعربون؟",
        a: "تدفع عربونًا في البداية، والباقي عند تسليم الملفات النهائية. ويمكن تقسيم المشاريع الكبيرة على دفعات مرتبطة بكل مرحلة. المبالغ والمواعيد مكتوبة في عرض السعر، فتوافق عليها قبل البدء. والدفع بتحويل بنكي.",
      },
      {
        q: "ما الملفات التي أستلمها؟ ولمن حقوق التصميم؟",
        a: "تستلم ملفات نهائية للاستخدام الرقمي والطباعة، مثل PNG وJPEG وSVG وPDF. وبعد سداد المبلغ كاملًا تنتقل إليك جميع حقوق التصميم النهائي.",
      },
      {
        q: "كيف نعمل معًا وأنت في مصر؟",
        a: "العمل كله عن بُعد: مكالمة فيديو في البداية، ومتابعة على واتساب طوال المشروع، وتسليم الملفات النهائية إلكترونيًا. التوقيت بين مصر والسعودية متقارب، فالتواصل سهل خلال يوم العمل.",
      },
      {
        q: "هل لديك خبرة مع السوق السعودي؟",
        a: "نعم. عملت كمصمم جرافيك وبراند أول في Showadz، وهي وكالة سعودية، على هويات بصرية لعلامات سعودية وخليجية، منها حيفا وروابط وعيادات يونيدنتس وروائع الأثاث الفاخر وأكاديمية ماكن وحملة يوم التأسيس لـ Pteam، ودرّبت مصممين في الفريق. وصممت أيضًا لعلامات سعودية مثل تطبيق Foam لخدمات السيارات وTiger Chips.",
      },
      {
        q: "هل تصمم شعارات عربية وإنجليزية؟",
        a: "نعم، أصمم هويات ثنائية اللغة يظهر فيها الاسم العربي والإنجليزي متوازنين ومن نفس الطابع، وهو ما يحتاجه أغلب العلامات في السوق السعودي.",
      },
      {
        q: "كم يستغرق تصميم الهوية؟",
        a: "الشعار من 7 إلى 10 أيام، والهوية البصرية الكاملة من أسبوعين إلى 3 أسابيع، والهوية مع الموقع من 4 إلى 6 أسابيع.",
      },
    ],
    otherLabel: "من مصر؟ شوف الأسعار بالجنيه",
  },
};

export const otherCountry = (c: Country): Country => (c === "egypt" ? "saudi-arabia" : "egypt");

/** Selected projects shown on both pages (slugs from lib/projects.ts). */
export const pricingWorkSlugs = [
  "AlSultanOmar-PremiumHoney",
  "Corelink-technologies",
  "Haifa-VeilsAndHijabs",
  "Q-West",
];

/** Work for Saudi clients, shown on the Saudi page (Behance case studies). */
export const saudiWork = [
  { name: "Haifa", note: "هوية بصرية · Showadz", href: "https://www.behance.net/gallery/204296833/Haifa-Branding" },
  { name: "Rawabet", note: "هوية بصرية · Showadz", href: "https://www.behance.net/gallery/197675955/Rawabet" },
  { name: "Unidents Clinics", note: "هوية عيادات أسنان · Showadz", href: "https://www.behance.net/gallery/206059009/Unidents-Clinics" },
  {
    name: "Masterpieces of Fine Furnishings",
    note: "هوية بصرية · Showadz",
    href: "https://www.behance.net/gallery/196517333/Masterpieces-of-fine-furnishings-Visual-Identity",
  },
  { name: "Maken Academy", note: "هوية منصة تعليمية · Showadz", href: "https://www.behance.net/gallery/196435613/Maken-Academy" },
  { name: "Pteam · يوم التأسيس", note: "حملة · Showadz", href: "https://www.behance.net/gallery/218086297/Pteam-Saudia-Founding-Day" },
  { name: "Foam", note: "هوية تطبيق خدمات سيارات", href: "https://www.behance.net/gallery/220912065/Foam-Smart-Car-Wash-Detailing-Experience" },
  { name: "Tiger Chips", note: "تغليف", href: "https://www.behance.net/gallery/175606141/Tiger-Chips-" },
];
