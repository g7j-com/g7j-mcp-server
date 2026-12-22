# @g7j/mcp-server

Official read-only Model Context Protocol (MCP) server for **[G7J](https://www.g7j.com)** — Global Digital Solution Intelligence Platform.

Query verified SaaS, AI, Cloud Hosting, Open-Source, and MCP Server technical due-diligence telemetry directly inside Claude Desktop, Cursor, Windsurf, or Claude Code.

## Quick Connect (Streamable HTTP — Zero Install)

### Claude Code CLI
```bash
claude mcp add --transport http g7j https://www.g7j.com/mcp
```

### Direct HTTP Discovery
```bash
curl https://www.g7j.com/mcp
```

## Local Stdio Bridge (`npx`)

For MCP hosts requiring a `stdio` command transport (Node.js 18+, zero dependencies):

```json
{
  "mcpServers": {
    "g7j": {
      "command": "npx",
      "args": ["-y", "@g7j/mcp-server"]
    }
  }
}
```

Override the target endpoint with `G7J_MCP_URL` (defaults to `https://www.g7j.com/mcp`).

## Read-Only Tools (5)

| Tool | Description |
| :--- | :--- |
| `search_solutions` | Search SaaS, AI tools, cloud providers, open-source repos, MCP servers, and market opportunities (Top 5 matches + canonical URLs). |
| `get_due_diligence` | Fetch SOC 2 / ISO 27001 / HIPAA, SAML SSO Tax, 90-day Statuspage outages, OpenSSF / OSV CVEs, MCP safety, and pricing summary. |
| `compare_tools` | Compare 2–4 software entities side by side with a canonical `/compare/...` link. |
| `audit_mcp_server` | Audit live MCP server endpoint health, auth scheme, estimated context window tokens, and destructive/shell tool warnings. |
| `estimate_llm_cloud_cost` | Estimate monthly LLM token costs or cloud egress / GPU infrastructure costs from real audited pricing tables. |

## Links
- Live Endpoint: `https://www.g7j.com/mcp`
- LLM Directory Guide: `https://www.g7j.com/llms.txt`
- Live Data Indexes: `https://www.g7j.com/indexes`
