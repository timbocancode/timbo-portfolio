import { createServer } from 'node:http';

const tools = {
  health_check: () => ({ ok: true, service: 'near-mcp-server-demo' }),
  summarize_scope: (input = {}) => ({
    scope: input.scope ?? 'No scope provided',
    confidence: 0.92,
  }),
};

const server = createServer(async (req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end('POST only');
    return;
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));

  const payload = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};
  const toolName = payload.tool;

  if (!toolName || !(toolName in tools)) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'Unknown tool' }));
    return;
  }

  const output = tools[toolName](payload.input ?? {});
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify(output));
});

server.listen(3939, () => {
  console.log('near-mcp-server-demo listening on :3939');
});
