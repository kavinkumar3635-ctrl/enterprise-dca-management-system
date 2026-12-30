# enterprise-dca-management-system
Full-stack enterprise management system replacing manual Excel/email workflows with automated allocation and SLA tracking.

## Engineering guide

Start with [project instructions](AGENTS.md) and [how to push a change](docs/git-workflow.md). For a worked example of explaining a technical choice, read [decision 001](docs/decisions.md).

| Goal | Files |
| --- | --- |
| Plan a feature | [Requirements](docs/requirements.md), [tasks](progress/tasks.md) |
| Trace the code | [Architecture](docs/architecture.md), [data design](docs/database-design.md) |
| Learn | [Roadmap](learning/roadmap.md), [concepts](learning/concepts.md), [debugging](learning/mistakes.md), [interview questions](learning/interview-questions.md) |
| Review progress | [Daily log](progress/daily-log.md), [weekly review](progress/weekly-review.md) |

Open this repository as the Codex workspace. Use the [project skills](.agents/skills) by name. For example:

> $documentation Review my current diff. Explain why this approach fits, compare one alternative, name the downside and link the supporting code. Mark untested claims. Draft the PR description.

Use $project-planner and $system-architect before coding, $learning-mentor and $debugging-mentor during practice, $test-engineer and $code-reviewer before pushing, and $interview-coach after a feature.

[Browse all nine skills and example prompts](.agents/skills/README.md), including [Git publishing](.agents/skills/git-publisher/SKILL.md).
