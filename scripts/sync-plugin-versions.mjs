#!/usr/bin/env node
// Copies each plugin's package.json version (managed by Changesets) into
// its .claude-plugin/plugin.json and its entry in .claude-plugin/marketplace.json.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pluginsDir = join(root, "plugins");
const marketplacePath = join(root, ".claude-plugin", "marketplace.json");

const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const writeJson = (p, data) => writeFileSync(p, JSON.stringify(data, null, 2) + "\n");

const marketplace = readJson(marketplacePath);

for (const dir of readdirSync(pluginsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const pkgPath = join(pluginsDir, dir.name, "package.json");
  const manifestPath = join(pluginsDir, dir.name, ".claude-plugin", "plugin.json");
  if (!existsSync(pkgPath) || !existsSync(manifestPath)) continue;

  const { version } = readJson(pkgPath);
  const manifest = readJson(manifestPath);
  manifest.version = version;
  writeJson(manifestPath, manifest);

  const entry = marketplace.plugins.find((p) => p.name === manifest.name);
  if (entry) entry.version = version;
  else console.warn(`No marketplace entry for plugin "${manifest.name}"`);

  console.log(`${manifest.name} -> ${version}`);
}

writeJson(marketplacePath, marketplace);
