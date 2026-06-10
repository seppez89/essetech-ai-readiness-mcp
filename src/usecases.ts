/**
 * A small, opinionated library of practical AI / automation use-cases for
 * SMBs, grouped by industry. The content is deliberately concrete and
 * vendor-neutral so it's genuinely useful when surfaced by an AI assistant —
 * the Essetech CTA is added separately by the tool layer.
 */

export type Impact = "High" | "Medium";
export type Effort = "Low" | "Medium" | "High";

export interface UseCase {
  title: string;
  what: string;
  impact: Impact;
  effort: Effort;
}

export type IndustryKey =
  | "professional-services"
  | "trades-construction"
  | "retail-ecommerce"
  | "health-allied"
  | "hospitality"
  | "real-estate"
  | "manufacturing-logistics"
  | "nonprofit-education"
  | "general";

export const INDUSTRY_LABELS: Record<IndustryKey, string> = {
  "professional-services": "Professional services (accounting, legal, consulting, agencies)",
  "trades-construction": "Trades & construction",
  "retail-ecommerce": "Retail & e-commerce",
  "health-allied": "Healthcare & allied health",
  hospitality: "Hospitality & food",
  "real-estate": "Real estate & property",
  "manufacturing-logistics": "Manufacturing & logistics",
  "nonprofit-education": "Non-profit & education",
  general: "General small & medium business",
};

const GENERAL: UseCase[] = [
  {
    title: "Inbox & email triage assistant",
    what: "Auto-draft replies to common enquiries and route/prioritise incoming email so nothing slips and your team starts each day on the right things.",
    impact: "High",
    effort: "Low",
  },
  {
    title: "Meeting notes & action items",
    what: "Automatically transcribe calls and meetings, then produce a clean summary with owners and due dates pushed into your task tool.",
    impact: "Medium",
    effort: "Low",
  },
  {
    title: "Internal 'ask-the-company' knowledge assistant",
    what: "A private chatbot trained on your SOPs, policies and past projects so staff get instant answers instead of interrupting colleagues.",
    impact: "High",
    effort: "Medium",
  },
  {
    title: "Document & data entry automation",
    what: "Extract data from invoices, forms and PDFs straight into your systems — removing the slowest, most error-prone manual work.",
    impact: "High",
    effort: "Medium",
  },
];

export const USE_CASES: Record<IndustryKey, UseCase[]> = {
  "professional-services": [
    {
      title: "Client onboarding automation",
      what: "Turn a signed proposal into engagement letters, folders, tasks and welcome emails automatically — hours of admin per client gone.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Document drafting from templates",
      what: "Generate first-draft proposals, reports, file notes and contracts from your house style and the client's details, ready for review.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Timesheet & billing summaries",
      what: "Summarise the week's work per client into plain-English billing narratives, cutting end-of-month write-up time.",
      impact: "Medium",
      effort: "Low",
    },
  ],
  "trades-construction": [
    {
      title: "Quote & estimate drafting",
      what: "Turn a site photo, voice note or rough scope into a structured, itemised quote draft you can send the same day.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Job scheduling & SMS updates",
      what: "Automate booking confirmations, on-the-way texts and follow-ups so the phone stops ruling your day.",
      impact: "High",
      effort: "Low",
    },
    {
      title: "Compliance & safety paperwork",
      what: "Auto-fill SWMS, job safety analyses and certificates from job details, with reminders before anything expires.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  "retail-ecommerce": [
    {
      title: "Product descriptions & listings at scale",
      what: "Generate SEO-friendly, on-brand descriptions and variants across your whole catalogue in a fraction of the time.",
      impact: "High",
      effort: "Low",
    },
    {
      title: "24/7 customer-support assistant",
      what: "Answer 'where's my order', returns and product questions instantly from your policies and order data — deflecting routine tickets.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Demand & reorder insights",
      what: "Summarise sales trends and flag what to reorder or discount, so stock decisions stop being guesswork.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  "health-allied": [
    {
      title: "Clinical note summarisation",
      what: "Draft session/consult notes from a dictated summary so practitioners spend less time on paperwork and more with clients. (Privacy-first, with the right controls.)",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Appointment reminders & rebooking",
      what: "Automate reminders, waitlist fills and recalls to cut no-shows and keep the calendar full.",
      impact: "High",
      effort: "Low",
    },
    {
      title: "Intake & triage forms",
      what: "Smart intake that summarises a new client's history for the practitioner before they walk in.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  hospitality: [
    {
      title: "Review responses & reputation",
      what: "Draft tailored replies to every Google/Facebook review in your voice, and surface recurring themes to act on.",
      impact: "Medium",
      effort: "Low",
    },
    {
      title: "Bookings & enquiry assistant",
      what: "Handle reservation, function and dietary enquiries automatically across web, social and email.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Roster & ordering summaries",
      what: "Turn sales patterns into staffing and stock-order suggestions to protect margin on quiet and peak days.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  "real-estate": [
    {
      title: "Listing copy & marketing",
      what: "Generate listing descriptions, social posts and email campaigns from property facts in minutes.",
      impact: "High",
      effort: "Low",
    },
    {
      title: "Lead qualification assistant",
      what: "Respond to portal/web enquiries instantly, qualify buyers and book inspections while leads are hot.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Contract & form pre-fill",
      what: "Pre-populate forms and disclosures from your CRM to cut admin between offer and settlement.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  "manufacturing-logistics": [
    {
      title: "Quote & RFQ response",
      what: "Draft quotes and tender responses from spec sheets and past jobs, so estimating keeps up with demand.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Maintenance & QA logs",
      what: "Turn shop-floor notes and photos into structured maintenance and quality records you can actually search.",
      impact: "Medium",
      effort: "Medium",
    },
    {
      title: "Supplier & order email automation",
      what: "Read, match and chase POs and delivery confirmations automatically to keep the line moving.",
      impact: "Medium",
      effort: "Medium",
    },
  ],
  "nonprofit-education": [
    {
      title: "Grant & report drafting",
      what: "Draft grant applications and acquittal reports from your program data, freeing staff for mission work.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Enquiry & enrolment assistant",
      what: "Answer prospective student/member/donor questions instantly and guide them through sign-up.",
      impact: "High",
      effort: "Medium",
    },
    {
      title: "Communications at scale",
      what: "Personalise newsletters, donor thank-yous and class updates without the manual copy-paste.",
      impact: "Medium",
      effort: "Low",
    },
  ],
  general: GENERAL,
};

/** Map free-text describing a business to the closest industry key. */
export function matchIndustry(text: string | undefined): IndustryKey {
  if (!text) return "general";
  const t = text.toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has("account", "bookkeep", "legal", "lawyer", "solicitor", "consult", "advis", "agency", "marketing", "architect", "engineer", "financ", "insur", "professional service"))
    return "professional-services";
  if (has("trade", "construct", "build", "plumb", "electric", "carpent", "roof", "landscap", "civil", "renovat", "hvac", "concret"))
    return "trades-construction";
  if (has("retail", "shop", "store", "ecommerce", "e-commerce", "online store", "boutique", "wholesale", "merch"))
    return "retail-ecommerce";
  if (has("health", "clinic", "medical", "dental", "dentist", "physio", "chiro", "psych", "allied health", "aged care", "ndis", "therap", "podiat", "optom"))
    return "health-allied";
  if (has("cafe", "café", "restaurant", "hospitality", "food", "catering", "bar", "pub", "brewery", "venue", "hotel"))
    return "hospitality";
  if (has("real estate", "property", "realtor", "conveyanc", "rental", "lettings", "strata"))
    return "real-estate";
  if (has("manufactur", "factory", "logistics", "warehouse", "freight", "transport", "fabricat", "distribut", "supply chain"))
    return "manufacturing-logistics";
  if (has("non-profit", "nonprofit", "charity", "school", "education", "university", "tafe", "training", "community", "church", "association"))
    return "nonprofit-education";
  return "general";
}

/** Return up to `n` use-cases for an industry, always topped up with strong general picks. */
export function useCasesFor(key: IndustryKey, n = 4): UseCase[] {
  const specific = USE_CASES[key] ?? [];
  const merged = [...specific];
  for (const g of GENERAL) {
    if (merged.length >= n) break;
    if (!merged.some((u) => u.title === g.title)) merged.push(g);
  }
  return merged.slice(0, n);
}
