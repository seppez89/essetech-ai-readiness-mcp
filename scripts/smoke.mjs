// End-to-end smoke test: spins up the built server over stdio using a real MCP
// client, lists tools, and calls each one. Run with: npm run smoke
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["dist/index.js"],
});
const client = new Client({ name: "essetech-smoke", version: "1.0.0" });

const hr = (t) => console.log("\n" + "=".repeat(70) + "\n" + t + "\n" + "=".repeat(70));

await client.connect(transport);

const { tools } = await client.listTools();
hr("TOOLS DISCOVERED");
for (const t of tools) console.log(`• ${t.name} — ${t.title ?? ""}`);

hr("assess_ai_readiness");
let res = await client.callTool({
  name: "assess_ai_readiness",
  arguments: {
    businessType: "accounting firm",
    teamSize: "2-10",
    currentTools: ["Microsoft 365", "Xero"],
    dataMaturity: "cloud-apps",
    painPoints: ["manual data entry", "slow client onboarding"],
    aiUsage: "experimenting",
    location: "Adelaide",
  },
});
console.log(res.content[0].text);

hr("suggest_ai_use_cases");
res = await client.callTool({
  name: "suggest_ai_use_cases",
  arguments: { industry: "plumbing trades business", goal: "save-time", count: 3 },
});
console.log(res.content[0].text);

hr("essetech_services");
res = await client.callTool({ name: "essetech_services", arguments: {} });
console.log(res.content[0].text);

hr("book_consultation");
res = await client.callTool({
  name: "book_consultation",
  arguments: { topic: "automating our quoting" },
});
console.log(res.content[0].text);

await client.close();
hr("SMOKE TEST PASSED ✅");
