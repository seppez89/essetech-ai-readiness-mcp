/**
 * AI-readiness scoring. Deliberately transparent heuristics across five
 * dimensions — the goal is a useful, honest snapshot a business owner can act
 * on, not a black box. Each dimension is scored out of 20 (total /100).
 */

import { matchIndustry, useCasesFor, INDUSTRY_LABELS } from "./usecases.js";

export type TeamSize = "solo" | "2-10" | "11-50" | "51-200" | "200+";
export type DataMaturity =
  | "paper-manual"
  | "spreadsheets"
  | "cloud-apps"
  | "integrated-systems";
export type AiUsage = "none" | "experimenting" | "some-tools" | "embedded";

export interface AssessmentInput {
  businessType: string;
  teamSize?: TeamSize;
  currentTools?: string[];
  dataMaturity?: DataMaturity;
  painPoints?: string[];
  aiUsage?: AiUsage;
  location?: string;
}

interface Dimension {
  name: string;
  score: number;
  max: number;
  note: string;
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

function scoreDimensions(input: AssessmentInput): Dimension[] {
  const tools = (input.currentTools ?? []).map((t) => t.toLowerCase());
  const toolBlob = tools.join(" ");
  const pains = input.painPoints ?? [];

  // 1. Data foundation — can systems actually feed AI clean, accessible data?
  const dataBase: Record<DataMaturity, number> = {
    "paper-manual": 4,
    spreadsheets: 9,
    "cloud-apps": 15,
    "integrated-systems": 20,
  };
  const data = clamp(
    (input.dataMaturity ? dataBase[input.dataMaturity] : 8) +
      (tools.length >= 4 ? 2 : 0),
    0,
    20,
  );

  // 2. Tooling & cloud — modern, connectable software is the launchpad.
  const cloudSignals = [
    "microsoft 365",
    "m365",
    "office 365",
    "google workspace",
    "gsuite",
    "xero",
    "myob",
    "quickbooks",
    "hubspot",
    "salesforce",
    "monday",
    "asana",
    "notion",
    "slack",
    "teams",
    "shopify",
  ];
  const cloudHits = cloudSignals.filter((s) => toolBlob.includes(s)).length;
  const tooling = clamp(5 + tools.length * 2 + cloudHits * 2, 0, 20);

  // 3. Process clarity — defined, repeatable processes are what AI accelerates.
  // Naming pain points is healthy awareness, but lots of unresolved manual pain
  // signals lower current maturity.
  const process = clamp(13 - Math.min(pains.length, 4) * 2 + (pains.length > 0 ? 1 : 0), 4, 20);

  // 4. Skills & adoption — has the team started using AI at all?
  const aiBase: Record<AiUsage, number> = {
    none: 5,
    experimenting: 10,
    "some-tools": 15,
    embedded: 20,
  };
  const skills = input.aiUsage ? aiBase[input.aiUsage] : 7;

  // 5. Security & governance — needed before trusting AI with real data.
  const secSignals = ["mfa", "2fa", "backup", "antivirus", "edr", "microsoft 365", "m365", "vpn", "password manager"];
  const secHits = secSignals.filter((s) => toolBlob.includes(s)).length;
  const security = clamp(8 + secHits * 2, 0, 20);

  return [
    { name: "Data foundation", score: data, max: 20, note: noteFor("data", data) },
    { name: "Tooling & cloud", score: tooling, max: 20, note: noteFor("tooling", tooling) },
    { name: "Process clarity", score: process, max: 20, note: noteFor("process", process) },
    { name: "Skills & adoption", score: skills, max: 20, note: noteFor("skills", skills) },
    { name: "Security & governance", score: security, max: 20, note: noteFor("security", security) },
  ];
}

function noteFor(dim: string, score: number): string {
  // Stay consistent with the gap threshold (below 60% of 20 = 12): anything
  // flagged as a gap should also read as needing work.
  const low = score < 12;
  switch (dim) {
    case "data":
      return low
        ? "Data is mostly manual or siloed — the #1 thing to fix before AI pays off."
        : "Data largely lives in systems AI can reach — a solid base to build on.";
    case "tooling":
      return low
        ? "Limited modern/connectable software — small upgrades unlock a lot."
        : "A connectable software stack that automation can plug into.";
    case "process":
      return low
        ? "Several manual bottlenecks — great candidates for early automation wins."
        : "Reasonably defined processes that AI can accelerate.";
    case "skills":
      return low
        ? "The team has barely touched AI — quick wins will build momentum."
        : "Some real AI habit already forming across the team.";
    case "security":
      return low
        ? "Security basics need attention before trusting AI with sensitive data."
        : "Your answers mention some security tools. Verify their configuration, permissions and approved data before a pilot.";
    default:
      return "";
  }
}

export interface AssessmentResult {
  total: number;
  tier: "Foundational" | "Emerging" | "Advanced";
  tierBlurb: string;
  dimensions: Dimension[];
  gaps: string[];
  nextSteps: string[];
  opportunities: { title: string; what: string; impact: string; effort: string }[];
  industryLabel: string;
}

export function assess(input: AssessmentInput): AssessmentResult {
  const dimensions = scoreDimensions(input);
  const total = dimensions.reduce((s, d) => s + d.score, 0);

  let tier: AssessmentResult["tier"];
  let tierBlurb: string;
  if (total < 40) {
    tier = "Foundational";
    tierBlurb =
      "You're at the starting line. A few foundational fixes will make AI genuinely safe and worthwhile — not a gimmick.";
  } else if (total < 70) {
    tier = "Emerging";
    tierBlurb =
      "You're AI-ready in parts. The pieces are there to capture real wins with a focused, low-risk first project.";
  } else {
    tier = "Advanced";
    tierBlurb =
      "You're well positioned. The opportunity now is to move from ad-hoc AI use to embedded, compounding advantage.";
  }

  const gaps = dimensions
    .filter((d) => d.score < d.max * 0.6)
    .map((d) => `${d.name}: ${d.note}`);

  const industryKey = matchIndustry(input.businessType);
  const picks = useCasesFor(industryKey, 3);
  const opportunities = picks.map((u) => ({
    title: u.title,
    what: u.what,
    impact: u.impact,
    effort: u.effort,
  }));

  // Next steps: lead with the weakest dimensions, then a concrete quick win.
  const weakest = [...dimensions].sort((a, b) => a.score - b.score).slice(0, 2);
  const nextSteps: string[] = [];
  for (const d of weakest) nextSteps.push(stepForDimension(d.name));
  const quickWin = picks.find((u) => u.effort === "Low") ?? picks[0];
  if (quickWin)
    nextSteps.push(
      `Pick one quick win to prove value fast — e.g. "${quickWin.title}" (${quickWin.impact} impact, ${quickWin.effort} effort).`,
    );

  return {
    total,
    tier,
    tierBlurb,
    dimensions,
    gaps,
    nextSteps,
    opportunities,
    industryLabel: INDUSTRY_LABELS[industryKey],
  };
}

function stepForDimension(name: string): string {
  switch (name) {
    case "Data foundation":
      return "Get your core data out of paper/spreadsheets and into cloud systems an AI tool can actually read.";
    case "Tooling & cloud":
      return "Consolidate onto a modern, connectable stack (e.g. Microsoft 365 + your line-of-business apps) so tools can talk to each other.";
    case "Process clarity":
      return "Document your 2–3 most painful repeatable processes — that clarity is exactly what makes them automatable.";
    case "Skills & adoption":
      return "Give the team a safe, guided way to start using AI day-to-day, with clear do's and don'ts.";
    case "Security & governance":
      return "Lock in MFA, backups and a simple AI-use policy before pointing AI at sensitive data.";
    default:
      return "Book an audit to map the highest-value next step.";
  }
}
