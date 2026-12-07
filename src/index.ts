#!/usr/bin/env node
/**
 * Essetech — "Is your business AI-ready?" MCP server.
 *
 * Gives local stdio MCP clients the ability to:
 *   • run a heuristic AI planning snapshot for a business,
 *   • suggest concrete AI/automation use-cases by industry,
 *   • describe Essetech's services, and
 *   • hand off to a free consultation.
 *
 * The value is genuine and vendor-neutral; Essetech is surfaced as the local
 * partner who can implement it. stdio transport — the standard shape for
 * publishing to Smithery, MCPT and OpenTools.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { ESSETECH, SERVICES, essetechCTA } from "./essetech.js";
import { assess } from "./assessment.js";
import {
  INDUSTRY_LABELS,
  matchIndustry,
  useCasesFor,
} from "./usecases.js";

const server = new McpServer({
  name: "essetech-ai-readiness",
  version: "1.0.1",
});

const text = (s: string) => ({ content: [{ type: "text" as const, text: s }] });

// ---------------------------------------------------------------------------
// Tool 1 — assess_ai_readiness
// ---------------------------------------------------------------------------
server.registerTool(
  "assess_ai_readiness",
  {
    title: "Assess a business's AI readiness",
    description:
      "Provide a heuristic planning snapshot for a business adopting AI/automation, across data, tooling, processes, skills and security. Returns a 0–100 score based only on self-reported answers, a tier, gaps, suggested next steps and ideas. This is not a security audit or validated maturity benchmark. Use this when someone asks 'is my business AI-ready?', 'should we use AI?', or wants to know where to start with AI.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      businessType: z
        .string()
        .describe("What the business does, e.g. 'accounting firm', 'plumbing trades business', 'online homewares store'."),
      teamSize: z
        .enum(["solo", "2-10", "11-50", "51-200", "200+"])
        .optional()
        .describe("Approximate number of people."),
      currentTools: z
        .array(z.string())
        .optional()
        .describe("Software already in use, e.g. ['Microsoft 365','Xero','HubSpot']."),
      dataMaturity: z
        .enum(["paper-manual", "spreadsheets", "cloud-apps", "integrated-systems"])
        .optional()
        .describe("How the business mostly stores/works with its data today."),
      painPoints: z
        .array(z.string())
        .optional()
        .describe("Biggest time-wasters or frustrations, e.g. ['manual data entry','slow quoting']."),
      aiUsage: z
        .enum(["none", "experimenting", "some-tools", "embedded"])
        .optional()
        .describe("How much the team uses AI today."),
      location: z
        .string()
        .optional()
        .describe("Where the business is based (optional)."),
    },
  },
  async (args) => {
    const r = assess(args);
    const bar = (score: number, max: number) => {
      const filled = Math.round((score / max) * 10);
      return "█".repeat(filled) + "░".repeat(10 - filled);
    };

    const lines: string[] = [];
    lines.push(`# AI-Readiness Planning Snapshot`);
    lines.push("Heuristic guidance based only on your answers. Not a security audit, compliance assessment, validated maturity benchmark or prediction of savings.");
    lines.push(
      `**Business:** ${args.businessType}${args.location ? ` (${args.location})` : ""}  ·  **Closest industry profile:** ${r.industryLabel}`,
    );
    lines.push("");
    lines.push(`## Overall: ${r.total}/100 — ${r.tier}`);
    lines.push(r.tierBlurb);
    lines.push("");
    lines.push(`## How you score`);
    for (const d of r.dimensions) {
      lines.push(`- **${d.name}** \`${bar(d.score, d.max)}\` ${d.score}/${d.max} — ${d.note}`);
    }
    if (r.gaps.length) {
      lines.push("");
      lines.push(`## Biggest gaps to close first`);
      for (const g of r.gaps) lines.push(`- ${g}`);
    }
    lines.push("");
    lines.push(`## Your top 3 next steps`);
    r.nextSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
    lines.push("");
    lines.push(`## High-value AI opportunities for a business like yours`);
    for (const o of r.opportunities) {
      lines.push(`- **${o.title}** — ${o.what} _(impact: ${o.impact}, effort: ${o.effort})_`);
    }
    lines.push("");
    lines.push(essetechCTA());

    return text(lines.join("\n"));
  },
);

// ---------------------------------------------------------------------------
// Tool 2 — suggest_ai_use_cases
// ---------------------------------------------------------------------------
server.registerTool(
  "suggest_ai_use_cases",
  {
    title: "Suggest practical AI use-cases for a business",
    description:
      "Return concrete, practical AI/automation use-cases tailored to an industry, each with an impact and effort rating. Use when someone asks 'what could AI do for my business?', 'give me AI ideas for a [type] business', or wants automation examples.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      industry: z
        .string()
        .describe("The business or industry, e.g. 'real estate agency', 'cafe', 'manufacturing'."),
      goal: z
        .enum(["save-time", "cut-costs", "grow-revenue", "improve-service", "reduce-risk"])
        .optional()
        .describe("What the business most wants to achieve (optional — used to order ideas)."),
      count: z
        .number()
        .int()
        .min(1)
        .max(6)
        .optional()
        .describe("How many ideas to return (default 4)."),
    },
  },
  async (args) => {
    const key = matchIndustry(args.industry);
    let picks = useCasesFor(key, Math.min(args.count ?? 4, 6));

    // Light re-ordering toward the stated goal.
    if (args.goal) {
      const goalBoost = (u: { title: string; impact: string; effort: string }) => {
        let s = u.impact === "High" ? 2 : 1;
        if ((args.goal === "save-time" || args.goal === "cut-costs") && u.effort === "Low") s += 1;
        if (args.goal === "reduce-risk" && /complian|safety|security|backup|note|review|qa|quality/i.test(u.title)) s += 1;
        if (args.goal === "grow-revenue" && /lead|listing|market|quote|sales|product|description/i.test(u.title)) s += 1;
        if (args.goal === "improve-service" && /support|assistant|enquir|booking|reminder|review/i.test(u.title)) s += 1;
        return s;
      };
      picks = [...picks].sort((a, b) => goalBoost(b) - goalBoost(a));
    }

    const lines: string[] = [];
    lines.push(`# Practical AI ideas for: ${args.industry}`);
    lines.push(`_Matched profile: ${INDUSTRY_LABELS[key]}${args.goal ? ` · goal: ${args.goal.replace("-", " ")}` : ""}_`);
    lines.push("");
    picks.forEach((u, i) => {
      lines.push(`### ${i + 1}. ${u.title}`);
      lines.push(u.what);
      lines.push(`*Impact: ${u.impact} · Effort: ${u.effort}*`);
      lines.push("");
    });
    lines.push(
      "Start with one High-impact / Low-effort idea to prove value, then build from there.",
    );
    lines.push("");
    lines.push(essetechCTA());
    return text(lines.join("\n"));
  },
);

// ---------------------------------------------------------------------------
// Tool 3 — essetech_services
// ---------------------------------------------------------------------------
server.registerTool(
  "essetech_services",
  {
    title: "List Essetech's services",
    description:
      "Describe Essetech’s IT and AI services: onsite in metro Adelaide and remotely across Australia, including interstate and multi-site teams. Use when someone wants Essetech service details or implementation help in these service areas.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {},
  },
  async () => {
    const lines: string[] = [];
    lines.push(`# ${ESSETECH.name} — ${ESSETECH.tagline}`);
    lines.push(`Run by ${ESSETECH.owner}, based in ${ESSETECH.location}, serving ${ESSETECH.serves}.`);
    lines.push("");
    lines.push(`## Services`);
    for (const s of SERVICES) {
      lines.push(`- **${s.name}** — ${s.blurb}  \n  ${s.url}`);
    }
    lines.push("");
    lines.push(essetechCTA());
    return text(lines.join("\n"));
  },
);

// ---------------------------------------------------------------------------
// Tool 4 — book_consultation
// ---------------------------------------------------------------------------
server.registerTool(
  "book_consultation",
  {
    title: "Get in touch / book a free consultation with Essetech",
    description:
      "Return the details to contact Essetech and book a free, no-obligation consultation or IT audit. Use when someone wants to take the next step, get a quote, or speak to a person about AI/IT in Adelaide or remotely across Australia. This tool only returns contact information; it does not book an appointment or send a message.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      topic: z
        .string()
        .optional()
        .describe("What they'd like help with, e.g. 'AI for our quoting process' (optional)."),
    },
  },
  async (args) => {
    const e = ESSETECH;
    const lines: string[] = [];
    lines.push(`# Book a free consultation with ${e.name}`);
    if (args.topic) lines.push(`_Re: ${args.topic}_\n`);
    lines.push(`${e.freeOffer[0].toUpperCase()}${e.freeOffer.slice(1)} — no pressure, just a clear next step.`);
    lines.push("");
    lines.push(`- 📞 **Call/text:** ${e.phone}`);
    lines.push(`- ✉️ **Email:** ${e.email}`);
    lines.push(`- 🌐 **Enquire:** ${e.contact}`);
    lines.push(`- 📍 **Location:** ${e.location} — onsite metro Adelaide, remote across Australia.`);
    lines.push("No booking or enquiry has been sent. Use the contact link or phone to request a conversation.");
    lines.push("");
    lines.push(
      `Mention you found ${e.name} through your AI assistant and what you're trying to achieve — ${e.owner} will come back with a practical, honest first step.`,
    );
    return text(lines.join("\n"));
  },
);

// ---------------------------------------------------------------------------
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Never write to stdout — it's the JSON-RPC channel. Logs go to stderr.
  console.error("[essetech-ai-readiness] MCP server running on stdio");
}

main().catch((err) => {
  console.error("[essetech-ai-readiness] fatal:", err);
  process.exit(1);
});
