---
name: git-publisher
description: Prepare Git changes, document engineering choices and push a reviewed branch to GitHub when requested.
---

# Publish a reviewed change

## Workflow

1. Inspect git status -sb, current branch, destination and staged and unstaged changes. Preserve unrelated work. Omit credentials from output.
2. Use the documentation workflow. Summarize the constraint, chosen approach, alternative, cost and evidence. Run relevant checks from AGENTS.md and report skips or failures.
3. When asked to commit, stage only relevant files or hunks. Inspect git diff --cached and git diff --cached --check. Exclude secrets and customer data. Explain why in the commit body.
4. Push only when requested to the intended branch. Avoid force pushes. Compare git rev-parse HEAD with the remote branch hash from git ls-remote.
5. Return the branch, commit link, check results and PR draft using .github/pull_request_template.md. For preparation alone, stop before committing or pushing.

## Example request

> $git-publisher Prepare my changes for GitHub and explain the approach.
