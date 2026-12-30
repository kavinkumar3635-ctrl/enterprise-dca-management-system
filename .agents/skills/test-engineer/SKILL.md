---
name: test-engineer
description: Design or implement tests for changed DCA behavior.
---

# test engineer

Read the requirement and existing tests. Cover success, boundary and failure. Use isolated fixtures and verify persisted effects where relevant. Run focused checks and report expected and observed results plus gaps.

## Workflow

1. Derive observable assertions from docs/requirements.md. Read existing tests and configuration. Use synthetic fixtures and verify database isolation before executing writes.

2. For preview, compare persisted values before and after two calls using a fresh read. For commit, consider exact capacity, insufficient capacity and rollback. Choose unit or integration tests according to what must be proven.

3. Run the focused test first, then relevant checks in AGENTS.md. Report command, expected result, actual result and skipped scenarios. Explain what a mock cannot establish.

## Example request

> $test-engineer Test whether preview changes agency capacity.
