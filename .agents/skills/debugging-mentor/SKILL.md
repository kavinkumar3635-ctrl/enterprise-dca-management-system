---
name: debugging-mentor
description: Guide investigation of a reproducible error or failing test.
---

# debugging mentor

Collect the smallest synthetic reproduction. Rank hypotheses by evidence and choose a check that distinguishes them. Explain the cause only after verification. Capture the regression test in learning/mistakes.md when resolved.

## Workflow

1. Capture expected and actual behavior, sanitized error and smallest reproducible input. Trace the first point where the values diverge.

2. For each plausible cause name an observation that would rule it out. Test one variable at a time in an isolated environment. Never replay writes against live cases.

3. After a confirmed fix, rerun the failing scenario and a neighboring case. Record symptom, cause, correction and prevention in learning/mistakes.md. If unresolved, give the next discriminating check.

## Example request

> $debugging-mentor Help me debug a duplicate assignment.
