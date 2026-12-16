import assert from "node:assert/strict";
import { once } from "node:events";
import { after, mock, test } from "node:test";
import express from "express";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import * as db from "../src/db.ts";
import * as git from "../src/git.ts";

// Exercise the HTTP middleware and SDK with two independent site bindings,
// without a database, a checkout or real credentials.
const bindings = ["host.test", "path.test/docs"];
mock.module("../src/db.ts", {
  namedExports: {
    ...db,
    getSiteByDomain: async (domain) => bindings.includes(domain)
      ? { id: domain, domain, brandName: domain, defaultBranch: "main", githubRepo: "" }
      : null,
    resolveOAuthToken: async (token) => token === "fixture" ? { name: "test", role: "admin" } : null,
    resolveSession: async () => null,
  },
});
mock.module("../src/git.ts", { namedExports: { ...git, ensureRepo: () => {} } });
const { resolveSiteMiddleware } = await import("../src/site.ts");
const { registerOAuth } = await import("../src/oauth.ts");
const { registerMcp } = await import("../src/mcp.ts");

const app = express();
app.use(express.json(), resolveSiteMiddleware);
registerOAuth(app);
registerMcp(app);
app.get("*", (req, res) => res.type("html").send(`Reader for ${req.site.domain}`));
const server = app.listen(0, "127.0.0.1");
await once(server, "listening");
after(() => server.close());
const local = `http://127.0.0.1:${server.address().port}`;

for (const binding of bindings) {
  const host = binding.split("/")[0];
  const headers = { "X-Forwarded-Host": host };
  const issuer = `https://${host}/docs`;
  test(`${binding} still serves the reader to browsers`, async () => {
    for (const path of ["/docs", "/docs/", "/docs/chapter"]) {
      const res = await fetch(local + path, { headers: { ...headers, Accept: "text/html" } });
      assert.equal(await res.text(), `Reader for ${binding}`);
    }
  });

  for (const path of ["/docs", "/docs/", "/docs/mcp"]) {
    test(`${binding} OAuth discovery and MCP at ${path}`, async () => {
      const res = await fetch(local + path, { method: "POST", headers });
      assert.equal(res.status, 401);
      const challenge = res.headers.get("www-authenticate");
      for (const probe of [{ "MCP-Protocol-Version": "2024-11-05" }, { Accept: "text/event-stream" }]) {
        const get = await fetch(local + path, { headers: { ...headers, ...probe } });
        assert.equal(get.status, 401);
        assert.equal(get.headers.get("www-authenticate"), challenge);
      }
      const url = new URL(challenge.match(/resource_metadata="([^"]+)"/)[1]);
      assert.equal(url.origin, `https://${host}`);
      for (const metadataPath of [url.pathname, "/.well-known/oauth-protected-resource" + path]) {
        const meta = await (await fetch(local + metadataPath, { headers })).json();
        assert.equal(meta.resource, `https://${host}${path}`);
        assert.deepEqual(meta.authorization_servers, [issuer]);
      }
      const client = new Client({ name: "codex", version: "1" });
      try {
        await client.connect(new StreamableHTTPClientTransport(new URL(local + path), {
          requestInit: { headers: { ...headers, Authorization: "Bearer fixture" } },
        }));
        const { tools } = await client.listTools();
        assert.ok(tools.some(tool => tool.name === "read_doc"));
        assert.ok(client.getInstructions().startsWith(`# ${binding} —`));
      } finally {
        await client.close();
      }
    });
  }
}
