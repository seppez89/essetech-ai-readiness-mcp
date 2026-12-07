# Essetech AI-readiness MCP

[![npm version](https://img.shields.io/npm/v/essetech-ai-readiness-mcp.svg)](https://www.npmjs.com/package/essetech-ai-readiness-mcp)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

A free, open-source [Model Context Protocol](https://modelcontextprotocol.io) server for MCP-compatible clients that support local **stdio** tools. It provides a planning snapshot, industry automation ideas and current service/contact details for **[Essetech](https://www.essetech.com.au/)**.

Essetech is based in Brooklyn Park, Adelaide. It provides onsite IT and AI services across metro Adelaide and remote services across Australia, including interstate and multi-site teams.

**Want a result in your browser?** Use the [free AI project check](https://www.essetech.com.au/ai-automation-consultant-australia.html#ai-fit-check). No installation or email is needed to see its suggested next step.

## What the tools do

| Tool | Result |
| --- | --- |
| `assess_ai_readiness` | A transparent heuristic score across five dimensions, gaps, suggested next steps and industry ideas. |
| `suggest_ai_use_cases` | Workflow ideas with indicative impact and effort labels. |
| `essetech_services` | AI consulting, secure Copilot/Claude rollouts, managed IT, local and remote support, fractional IT management, cybersecurity, cloud and web services. |
| `book_consultation` | Contact details and a link to enquire. It does **not** create a booking, send an enquiry or contact Essetech. |

The readiness score is based only on the answers supplied. It is a planning prompt, **not a security audit, compliance assessment, validated maturity benchmark or prediction of savings**. A software name does not prove that its security controls are configured. Verify permissions, provider/plan terms and approval responsibilities before using business data.

## Install in a local MCP client

Requires Node.js 18 or later. Add this server using your client's documented local MCP configuration:

```json
{
  "mcpServers": {
    "essetech-ai-readiness": {
      "command": "npx",
      "args": ["-y", "essetech-ai-readiness-mcp"]
    }
  }
}
```

Ask: “Help us choose a first AI workflow. We are a multi-site Australian business using Microsoft 365, and repeated reporting is the problem.”

Support depends on the client's available transports and configuration. This package provides a local stdio server; it does not provide a hosted HTTP endpoint. Installing it does not make Essetech appear automatically in other people's AI answers.

## Privacy and permissions

The server's four tools are read-only. The server does not call external APIs, send email, store assessments or access business accounts. It receives only the arguments supplied by the MCP client and returns text.

Your AI client may send prompts and tool results to its own provider. Check that client's settings and the provider's terms. Avoid supplying passwords, personal records or confidential documents. The source code's local execution does not mean the entire AI conversation stays on your device.

## From source

```bash
git clone https://github.com/seppez89/essetech-ai-readiness-mcp
cd essetech-ai-readiness-mcp
npm install
npm run build
npm run smoke
```

Point a local MCP client at `node /absolute/path/to/dist/index.js`.

The server runs over stdio; stdout is reserved for JSON-RPC. Development logs belong on stderr. Business details and canonical service links live in `src/essetech.ts`; the scoring heuristics are in `src/assessment.ts`.

## Working with Essetech

- [AI consulting across Australia](https://www.essetech.com.au/ai-automation-consultant-australia.html)
- [Remote IT support and managed services](https://www.essetech.com.au/remote-it-support-australia.html)
- [Australia-wide service and delivery guide](https://www.essetech.com.au/how-remote-delivery-works.html)
- [Published prices](https://www.essetech.com.au/pricing-adelaide.html)
- [Enquire about a project](https://www.essetech.com.au/contact.html?service=ai#contactForm)

Phone **0404 311 791** · **support@essetech.com.au**. The first conversation is free. Discovery, builds and ongoing care are quoted before they start.

## License

MIT — see [LICENSE](./LICENSE).
