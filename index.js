#!/usr/bin/env node
/**
 * @g7j/mcp-server — Official Read-Only G7J MCP Stdio-to-HTTP Bridge
 *
 * Bridges newline-delimited JSON-RPC 2.0 stdio messages from local MCP hosts
 * (Claude Desktop, Cursor, Windsurf, Claude Code) to G7J's remote Streamable HTTP
 * endpoint (https://www.g7j.com/mcp). Zero external runtime dependencies.
 */

import readline from 'node:readline';

const ENDPOINT = (process.env.G7J_MCP_URL || 'https://www.g7j.com/mcp').trim();
const TIMEOUT_MS = Number.parseInt(process.env.G7J_MCP_TIMEOUT_MS || '15000', 10) || 15000;

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

async function forwardJSONRPC(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeMessage({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
    });
    return;
  }

  const isNotification = parsed && typeof parsed === 'object' && !Object.hasOwn(parsed, 'id');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': '@g7j/mcp-server/1.0.0',
      },
      body: JSON.stringify(parsed),
      signal: controller.signal,
    });

    if (resp.status === 202 || resp.status === 204 || isNotification) {
      return;
    }

    const text = await resp.text();
    if (!text.trim()) return;

    try {
      const json = JSON.parse(text);
      writeMessage(json);
    } catch {
      writeMessage({
        jsonrpc: '2.0',
        id: parsed?.id ?? null,
        error: {
          code: -32603,
          message: `Upstream returned non-JSON HTTP ${resp.status}`,
        },
      });
    }
  } catch (err) {
    if (!isNotification) {
      writeMessage({
        jsonrpc: '2.0',
        id: parsed?.id ?? null,
        error: {
          code: -32603,
          message: `Failed to reach ${ENDPOINT}: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    } else {
      process.stderr.write(`[g7j-mcp] notification error: ${err}\n`);
    }
  } finally {
    clearTimeout(timer);
  }
}

rl.on('line', (line) => {
  forwardJSONRPC(line).catch((err) => {
    process.stderr.write(`[g7j-mcp] unhandled bridge error: ${err}\n`);
  });
});

rl.on('close', () => {
  process.exit(0);
});
