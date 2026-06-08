# Contributing

## Add a new plugin

1. Create `plugins/<name>/.claude-plugin/plugin.json` — only `name` is required.
2. Add skills under `plugins/<name>/skills/<skill>/SKILL.md`. Frontmatter needs at
   least a `description` (and usually `name`); `allowed-tools` scopes what it can run.
3. Register the plugin in `.claude-plugin/marketplace.json` under `plugins`, with a
   local `source` like `"./plugins/<name>"`.
4. Validate before pushing:
   - Structure check: `node scripts/validate-marketplace.mjs` (also runs in CI on
     every push/PR — see `.github/workflows/validate.yml`).
   - Live check: from this repo's parent folder, run `claude` then
     `/plugin marketplace add ./shared-tools-marketplace` and confirm the plugin and
     its skills load with no errors (`/plugin` → Errors tab).

## Conventions

- **Skills wrap documented commands — they never become the *only* way to do
  something.** Keep canonical commands in each project's `CLAUDE.md`/build files so
  the project still works for anyone without these plugins.
- **Read-wide, write-narrow.** Read-only skills may safely span the whole org
  (e.g. `my-prs`, `review-queue`); destructive skills stay scoped (e.g.
  `stale-branches` is current-repo only). Blast radius should follow risk.
- Skills are stack-agnostic where possible; anything org-specific (e.g. the
  `Nastel` org name) should be obvious and easy to change.
