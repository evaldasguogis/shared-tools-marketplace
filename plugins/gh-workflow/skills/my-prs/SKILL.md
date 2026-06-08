---
name: my-prs
description: Show the status of my open pull requests across the whole Nastel org. Use when asked about "my PRs", "my open PRs", or what I have in flight.
allowed-tools: Bash(gh search prs:*), Bash(gh pr view:*)
---

Report the user's open PRs across the entire org.

1. Find them (org-wide):
   `gh search prs --author=@me --state=open --owner Nastel --json number,title,repository,updatedAt,url`
   (Note: `gh search prs` cannot return review/CI status — that's why step 2 exists.)
2. For each PR, enrich it — the list of your own open PRs is small, so this is cheap:
   `gh pr view <url> --json reviewDecision,mergeable,statusCheckRollup,isDraft`
3. Present a short list sorted oldest-first: repo · #number · title · review decision
   (approved / changes requested / review required) · CI (pass/fail/pending).
   **Put any PR that is approved AND green AND not a draft at the very top** —
   that's the one the user can merge right now.

Keep it terse; this is a glance, not a report. If there are none, say so in one line.
