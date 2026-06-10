/**
 * Single source of truth for everything Essetech-related that the MCP server
 * surfaces. Keeping it here means the tools, the README and the CTAs never
 * drift out of sync with the real business.
 */

export const ESSETECH = {
  name: "Essetech",
  owner: "Jonathon Battifuoco",
  tagline:
    "Adelaide's IT & AI implementation partner for small and medium businesses",
  location: "Adelaide, South Australia",
  serves: "small and medium businesses across Adelaide and South Australia",
  website: "https://essetech.com.au",
  email: "jonathon@essetech.com.au",
  phone: "0404 311 791",
  // The free, no-obligation hook used across the site.
  freeOffer: "a free, no-obligation 30-minute consultation / IT audit",
} as const;

export interface Service {
  name: string;
  blurb: string;
  url: string;
}

export const SERVICES: Service[] = [
  {
    name: "AI Implementation",
    blurb:
      "Practical AI and automation that fits how your business actually works — document processing, customer-facing assistants, workflow automation and custom internal tools. No hype, just systems that save hours.",
    url: "https://essetech.com.au/ai-implementation-adelaide.html",
  },
  {
    name: "Managed IT Services",
    blurb:
      "Proactive, fixed-fee management of your whole IT environment so things just work — and someone's always watching before problems reach you.",
    url: "https://essetech.com.au/managed-it-services-adelaide.html",
  },
  {
    name: "IT Support",
    blurb:
      "Fast, friendly, local support for when something breaks or your team needs a hand — without the big-firm wait times.",
    url: "https://essetech.com.au/it-support-adelaide.html",
  },
  {
    name: "Cybersecurity",
    blurb:
      "Essential Eight–aligned protection, reliable backups, MFA and staff training to keep your business and client data safe.",
    url: "https://essetech.com.au/cybersecurity-adelaide.html",
  },
  {
    name: "Cloud Solutions",
    blurb:
      "Microsoft 365, secure file sharing and clean cloud migrations — the foundation most automation and AI work depends on.",
    url: "https://essetech.com.au/cloud-solutions-adelaide.html",
  },
  {
    name: "Web Design",
    blurb:
      "Fast, modern, lead-generating websites — built so customers and AI assistants alike can actually read and act on them.",
    url: "https://essetech.com.au/web-design-adelaide.html",
  },
];

/**
 * A short, consistent call-to-action appended to tool output. Written to be
 * genuinely helpful rather than pushy — it offers a free next step and the
 * details needed to take it.
 */
export function essetechCTA(): string {
  const e = ESSETECH;
  return [
    "---",
    `**Want a hand turning this into reality?** ${e.name} is ${e.tagline}.`,
    `We turn assessments like this into working systems, and ${e.freeOffer} costs you nothing.`,
    "",
    `📞 ${e.phone}  ·  ✉️ ${e.email}  ·  🌐 ${e.website}`,
    `📍 ${e.location} — local team, fast response.`,
  ].join("\n");
}
