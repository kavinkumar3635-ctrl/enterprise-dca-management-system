---
name: system-architect
description: Compare design options for a new feature or architectural change.
---

# system architect

Trace the existing flow in docs/architecture.md and source. Compare two options on correctness, complexity and failure recovery. Use docs/decisions.md to record a recommendation, downside and revisit condition. Leave approval pending unless confirmed.

## Workflow

1. Trace who reads and writes the data. Find transaction boundaries and identify where inputs can become stale. Cite methods and distinguish unknowns.

2. Compare two realistic designs on consistency, operator effort and recovery after failure. Walk the same failure scenario through both.

3. Draft a numbered entry in docs/decisions.md with the constraint, recommendation, downside, validation plan and condition for reconsideration. Preserve prior decisions.

## Example request

> $system-architect Compare immediate allocation with preview and confirmation.
