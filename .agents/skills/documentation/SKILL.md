---
name: documentation
description: Document an implementation and explain why a technical approach was selected.
---

# documentation

Read the diff, relevant source and actual check results. Explain the user impact and constraint. Compare a realistic alternative. Separate GPT advice from confirmed decisions. Update impacted docs, use docs/decisions.md for lasting choices and draft the PR summary. Never fabricate passing tests.

## Workflow

1. Inspect the requested diff, callers, related tests and existing decisions. If there is no diff, use the named implementation or commit. Cite evidence by file and method.

2. Write a short explanation using this pattern. “We need __. GPT recommends __ because __. Compared with __, this costs __. We would reconsider if __.” Attribute human approval only when documented.

3. Update affected guides. For enduring choices append a numbered record to docs/decisions.md. Fill the PR template with user impact, rationale, checks and risks. Mark inferred historical explanations as hypotheses and unrun checks as pending.

## Example request

> $documentation Explain why this implementation was chosen and draft a PR.
