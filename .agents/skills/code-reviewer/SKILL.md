---
name: code-reviewer
description: Review a proposed change for defects, test gaps and engineering trade-offs.
---

# code reviewer

Inspect the diff and affected callers. Check permissions, stale capacity, transaction boundaries and error handling where relevant. Report findings by severity with file, line, trigger and a regression test. Separate confirmed defects from questions. State what was not tested.

## Workflow

1. Use git diff --cached for staged work. For a branch review identify the merge base and inspect the complete requested diff. Follow changed contracts to callers.

2. Try a concrete counterexample such as a repeated confirmation or two requests competing for one slot. Check whether validation occurs at the write boundary.

3. Lead with reproducible findings ordered by impact. For each give file and line, trigger, observed risk, smallest fix and regression test. If none, state the inspected scope and remaining coverage gaps.

## Example request

> $code-reviewer Review my staged assignment changes.
