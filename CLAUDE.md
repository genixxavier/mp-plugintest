# mp-codigoplugin

Claude Code plugin marketplace. Plugins live in `plugins/<name>/`; the catalog is `.claude-plugin/marketplace.json`.

## Versioning (Changesets)

Plugin versions are managed with `@changesets/cli`. **Never edit versions by hand** in `plugin.json`, `marketplace.json` or `package.json`.

- Each plugin has a private `plugins/<name>/package.json` (same `name` as in `plugin.json`). It is the source of truth Changesets bumps.
- `scripts/sync-plugin-versions.mjs` copies that version into `plugins/<name>/.claude-plugin/plugin.json` and the plugin's entry in `.claude-plugin/marketplace.json` (matched by name).
- `.changeset/config.json` sets `privatePackages.version: true`; without it Changesets skips private packages.

### When you change a plugin (skills, commands, agents, hooks, manifest)

1. `npm run changeset` — pick the plugin and bump type (patch/minor/major) and write a summary. Commit the generated `.changeset/*.md` with the change.
2. `npm run version` — runs `changeset version` then the sync script; updates `package.json`, `CHANGELOG.md`, `plugin.json` and `marketplace.json`. Commit the result.
3. `npm run sync` — re-run only the sync script if versions drift.

### Adding a new plugin

Create `plugins/<name>/.claude-plugin/plugin.json`, a private `plugins/<name>/package.json` with matching `name` and `version`, and an entry in `marketplace.json`.

`metadata.version` in `marketplace.json` is the marketplace's own version and is not managed by the sync script.
