# shared-tools (Claude Code plugin marketplace)

Internal Claude Code plugins for the team, owned by **meshIQ**.

## Plugins

- **gh-workflow** — tiny `gh`-CLI skills for everyday PR/branch housekeeping:
  - `my-prs` — your open PRs across the Nastel org, with the merge-ready ones on top
  - `review-queue` — PRs awaiting your review, oldest-first
  - `stale-branches` — in the current repo, find merged-PR branches you forgot to delete (asks before deleting; never touches `main`/`master`/`release/*`/`hotfix/*`)

## Use it

```
/plugin marketplace add evaldasguogis/shared-tools-marketplace
/plugin install gh-workflow@shared-tools
```

Or enable it per-project by committing this to the project's `.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "shared-tools": { "source": { "source": "github", "repo": "evaldasguogis/shared-tools-marketplace" } }
  },
  "enabledPlugins": { "gh-workflow@shared-tools": true }
}
```

> Hosted at `evaldasguogis/shared-tools-marketplace` (personal space) for now;
> owned by meshIQ (the `owner` field is just a label, independent of the host).
> Requires the `gh` CLI authenticated inside your environment.
