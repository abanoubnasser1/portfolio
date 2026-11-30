// Google Forms that receive the site's forms.
// Fill these from the JSON line that scripts/google-form-setup.gs prints
// (see scripts/build-google-form-script.ts). Until then, sending to Google is skipped.
export type GoogleFormConfig = {
  action: string;
  entries: Record<string, string>;
};

export const googleForms: Record<"questionnaire" | "quote" | "contact", GoogleFormConfig> = {
  contact: {
    action:
      "https://docs.google.com/forms/d/e/1FAIpQLSfT8yQOUesIdx-eGHgPRoDLfXGyrzLlOJ8MyXPxG1gHqv6U1Q/formResponse",
    entries: {
      name: "entry.1512364692",
      email: "entry.1475561897",
      message: "entry.1107452620",
    },
  },
  questionnaire: {
    action:
      "https://docs.google.com/forms/d/e/1FAIpQLScUsFim_dHXUSaTeIrVzoaIgSFRHKbv0-C9mFh26um2c3MQFg/formResponse",
    entries: {
      brand_name: "entry.2047416075",
      name_story: "entry.1153127925",
      tagline: "entry.33264288",
      offer_type: "entry.958293321",
      offer_details: "entry.1997294044",
      strength_points: "entry.2031597001",
      adjectives: "entry.1600498594",
      audience_age: "entry.1941704347",
      audience_gender: "entry.704521082",
      audience_geo: "entry.1200047334",
      audience_interests: "entry.119279432",
      audience_income: "entry.319609811",
      logo_restrictions: "entry.611086012",
      colors_wanted: "entry.532544179",
      colors_unwanted: "entry.1159419605",
      logos_admired: "entry.114628980",
      logos_disliked: "entry.966755184",
      sketches: "entry.2131487157",
      visual_style: "entry.111544573",
      logo_usage: "entry.1843985033",
      style_preference: "entry.2019286387",
      traditional_or_modern: "entry.1844988469",
      symbols: "entry.173436895",
      final_notes: "entry.2057944404",
    },
  },
  quote: {
    action:
      "https://docs.google.com/forms/d/e/1FAIpQLSdPPRu9DTIEJu1p2MHuq0tLc7FchSoPFKEzVN9ahhiAPYi4fA/formResponse",
    entries: {
      package: "entry.1189409439",
      name: "entry.1288813658",
      business_name: "entry.1991261027",
      business_type: "entry.670105602",
      stage: "entry.1193001254",
      logo_type: "entry.1051196990",
      logo_usage: "entry.954167303",
      colors: "entry.644339276",
      inspiration: "entry.988954289",
      competitors: "entry.1095727569",
      pages: "entry.509095953",
      domain: "entry.509325124",
      content_ready: "entry.1231333554",
      ecommerce: "entry.1863778673",
      product_count: "entry.569193455",
      packaging_type: "entry.1909105843",
      printer: "entry.1024624422",
      quantity: "entry.895225005",
      need: "entry.267302843",
      extras: "entry.1368403131",
      timeline: "entry.1255209509",
      budget: "entry.329550750",
      phone: "entry.853835942",
      notes: "entry.743065693",
    },
  },
};

export const isGoogleFormReady = (form: GoogleFormConfig) =>
  form.action.startsWith("https://docs.google.com/forms/") &&
  Object.keys(form.entries).length > 0;

// Google Forms does not send CORS headers, so the response is opaque:
// a resolved fetch means the request reached Google.
export async function submitToGoogleForm(
  form: GoogleFormConfig,
  answers: Record<string, string>,
): Promise<void> {
  if (!isGoogleFormReady(form)) {
    throw new Error("Google Form is not configured");
  }
  const body = new URLSearchParams();
  for (const [fieldId, value] of Object.entries(answers)) {
    const entry = form.entries[fieldId];
    if (entry && value) body.append(entry, value);
  }
  await fetch(form.action, { method: "POST", mode: "no-cors", body });
}
