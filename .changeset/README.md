# Changesets

Each plugin in `plugins/*` has a private `package.json` so Changesets can version it.
Run `npm run changeset` to describe a change, then `npm run version` to bump versions.
The version script syncs the new version into each plugin's `.claude-plugin/plugin.json`
and its entry in `.claude-plugin/marketplace.json`.
