---
name: review-queue
description: List pull requests waiting on my review across the Nastel org. Use when asked "what do I need to review", "my review queue", or for PRs requesting my review.
allowed-tools: Bash(gh search prs:*)
---

List PRs awaiting the user's review, org-wide:

`gh search prs --review-requested=@me --state=open --owner Nastel --json number,title,repository,author,updatedAt,url`

Sort **oldest-updated first** (the most stale review at the top — that's the one
holding someone up). Show: repo · #number · title · author · age. Keep it a tight
worklist. If the list is empty, say so in one line.
