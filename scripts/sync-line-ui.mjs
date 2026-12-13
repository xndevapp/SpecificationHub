// Build line-ui and copy the result into packages/line-ui/lib.
//
// The hub is built from its own repository alone (Docker, CI), where the
// neighbouring line-ui checkout does not exist, so a built copy is committed.
// Run after changing line-ui:  npm run sync:line-ui
// Another checkout location:   LINE_UI_DIR=/path/to/line-ui npm run sync:line-ui
import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(process.env.LINE_UI_DIR ?? path.join(root, "../line-ui"));
const lib = path.join(root, "packages/line-ui/lib");

if (!existsSync(path.join(source, "package.json"))) {
  console.error(`line-ui not found at ${source} (set LINE_UI_DIR)`);
  process.exit(1);
}

execSync("npm run build", { cwd: source, stdio: "inherit" });

rmSync(lib, { recursive: true, force: true });
cpSync(path.join(source, "dist"), lib, {
  recursive: true,
  // No source maps, and not the three.js viewer: the hub doesn't use it.
  filter: (src) => !/\.map$|[\\/]viewer(\.js|\.d\.ts)?$/.test(src),
});
for (const f of readdirSync(lib).filter((name) => name.endsWith(".js"))) {
  const file = path.join(lib, f);
  writeFileSync(file, readFileSync(file, "utf8").replace(/\n?\/\/# sourceMappingURL=.*\n?$/, "\n"));
}
console.log(`line-ui copied to ${path.relative(root, lib)}`);
