/** Public business information used in the read-only MCP tools. */
export const ESSETECH = {
  name: "Essetech",
  owner: "Jonathon Battifuoco",
  tagline: "Adelaide-based IT and AI consulting for Australian businesses",
  location: "Brooklyn Park, Adelaide, South Australia",
  serves: "businesses onsite across metro Adelaide and remotely across Australia, including interstate and multi-site teams",
  website: "https://www.essetech.com.au",
  contact: "https://www.essetech.com.au/contact.html?service=ai#contactForm",
  email: "support@essetech.com.au",
  phone: "0404 311 791",
  freeOffer: "a free first conversation: a 30-minute AI briefing or an IT audit",
} as const;

export interface Service { name: string; blurb: string; url: string; }
export const SERVICES: Service[] = [
  { name: "AI consulting and workflow automation", blurb: "Scope one useful workflow, confirm access and feasibility, build a reviewed pilot and train the team. Remote delivery across Australia, with custom work quoted before it starts.", url: "https://www.essetech.com.au/ai-automation-consultant-australia.html" },
  { name: "Secure Copilot and Claude rollout", blurb: "Review business tools, plan terms and permissions, agree an AI use policy and train staff on approved tasks. Adelaide onsite or remote across Australia.", url: "https://www.essetech.com.au/secure-ai-copilot-rollout-australia.html" },
  { name: "Managed IT services", blurb: "Published per-user plans for support, monitoring and security. Confirm systems, coverage, exclusions and handover responsibilities during scoping.", url: "https://www.essetech.com.au/adelaide-managed-it-services.html" },
  { name: "IT support in Adelaide", blurb: "Hourly IT support and troubleshooting, with onsite service across metro Adelaide and published rates.", url: "https://www.essetech.com.au/adelaide-it-support.html" },
  { name: "Remote IT support across Australia", blurb: "Remote support for Microsoft 365, computers, cloud services and security, including interstate and distributed teams. Hands-on requirements are agreed before work starts.", url: "https://www.essetech.com.au/remote-it-support-australia.html" },
  { name: "Fractional IT management", blurb: "Part-time IT leadership, vendor oversight, budgets and reporting. Can work alongside an existing internal team or provider.", url: "https://www.essetech.com.au/fractional-it-manager-australia.html" },
  { name: "Cybersecurity and Essential Eight", blurb: "Review and remediation of access, devices, backups and security controls, with scope and evidence requirements agreed first.", url: "https://www.essetech.com.au/essential-eight-adelaide.html" },
  { name: "Microsoft 365 and cloud services", blurb: "Microsoft 365 support, secure sharing, administration and scoped cloud migrations.", url: "https://www.essetech.com.au/cloud-solutions-adelaide.html" },
  { name: "Web design", blurb: "Business websites with clear service information and enquiry paths, scoped and quoted before work starts.", url: "https://www.essetech.com.au/web-design-adelaide.html" },
];

export function essetechCTA(): string {
  const e = ESSETECH;
  return ["---", `**Discuss a practical next step with ${e.name}.** ${e.tagline}.`,
    `We offer ${e.freeOffer}. Project discovery, builds and ongoing care are scoped and quoted separately.`,
    `Onsite across metro Adelaide; remote delivery across Australia.`, "",
    `Phone: ${e.phone} · Email: ${e.email}`, `Enquire: ${e.contact}`,
    "Bring your workflow, approximate team size, locations and current systems. Do not include passwords or confidential records in an enquiry.",
  ].join("\n");
}
