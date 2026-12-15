import crypto from "node:crypto";

/**
 * Which AI application is calling, and the one branch that belongs to it.
 *
 * Left to name branches themselves, AIs make one per task. So the server does
 * it: every application has a single lasting branch, "ai/<application>".
 */

// Words that say how the application connects, not which one it is.
const PLUMBING = new Set(["mcp", "client", "proxy", "remote", "connector", "server"]);
// What is left of such a name ("MCP CLI Proxy") identifies nobody.
const NOBODY = new Set(["cli", "fallback", "test", "sdk", "app", "default", "unknown"]);

// Names applications introduce themselves with → the names people know.
const KNOWN: [RegExp, string][] = [
  [/^openai/, "chatgpt"],
  [/^(claude-ai|anthropic|local-agent-mode)/, "claude"],
  [/^cursor/, "cursor"],
];

/** "claude-code (via mcp-remote 0.1)" → "claude-code"; null when the name says nothing. */
export function assistantSlug(name: unknown): string | null {
  if (typeof name !== "string") return null;
  const words = name
    .replace(/\(.*$/, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !PLUMBING.has(w));
  if (words.every((w) => NOBODY.has(w))) return null;
  const slug = words.join("-");
  return KNOWN.find(([re]) => re.test(slug))?.[1] ?? slug.slice(0, 40).replace(/-$/, "");
}

export const assistantBranch = (slug: string | null): string => `ai/${slug ?? "assistant"}`;

// An application gives its name only when it connects. The session id we answer
// with comes back on every later request, so the name travels inside it and the
// server still keeps nothing in memory. It picks a default branch; it is not a
// credential.
const SESSION = /^([a-z0-9-]{1,40})\.[0-9a-f]{32}$/;

export const sessionIdFor = (slug: string): string => `${slug}.${crypto.randomBytes(16).toString("hex")}`;

export const slugOfSession = (id: string | undefined): string | null => SESSION.exec(id ?? "")?.[1] ?? null;
