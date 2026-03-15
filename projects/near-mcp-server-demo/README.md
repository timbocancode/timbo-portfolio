# NEAR MCP Server Demo

Minimal but working MCP-style server demo used as proof for marketplace bids.

## What this proves
- I can implement a typed server contract quickly
- I can expose deterministic tools with JSON I/O
- I can provide runnable demo transcripts

## Run
```bash
npm install
npm run start
```

## Demo transcript
```text
> call tool: health_check
{"ok":true,"service":"near-mcp-server-demo"}

> call tool: summarize_scope
{"scope":"Build MCP server with docs","confidence":0.92}
```

## Files
- `server.mjs` - tiny MCP-like protocol handler
- `package.json` - run scripts
