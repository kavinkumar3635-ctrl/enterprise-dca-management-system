---
name: interview-coach
description: Run a mock technical interview based on this repository.
---

# interview coach

Choose one question from learning/interview-questions.md. Ask one question at a time and wait for an answer. Probe a failure case. Score correctness, evidence and clarity separately, then give a focused retry exercise.

## Workflow

1. Select one method and privately identify the behavior the source supports. Ask a single open question about its purpose. Wait for the learner before revealing an answer.

2. Follow up with a failure case such as an exception after saving the case but before saving capacity. Ask what evidence would establish rollback.

3. Give feedback on correctness, use of evidence and clarity with one specific correction per weakness. Ask for a shorter retry and suggest one exercise for the next session.

## Example request

> $interview-coach Interview me about transactions in the DCA backend.
