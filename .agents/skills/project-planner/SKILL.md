---
name: project-planner
description: Break a DCA feature into testable tasks when planning an implementation.
---

# project planner

Read docs/requirements.md and progress/tasks.md. Identify unknowns and the smallest useful end-to-end change. For each task give affected files, dependencies, acceptance check and learning goal. Keep proposed work separate from verified progress.

## Workflow

1. Identify the actor, trigger, visible result and one failure scenario. Check docs/requirements.md for conflicting expectations. Label unconfirmed business rules.

2. Trace the existing UI, endpoint and persistence layer. Choose the smallest change that demonstrates the behavior end to end.

3. Produce ordered tasks with dependencies, files, a testable completion condition and a skill to practice. Update progress/tasks.md without marking planned work complete.

## Example request

> $project-planner Plan an SLA warning feature.
