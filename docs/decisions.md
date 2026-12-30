# Engineering decision log

Give each consequential choice a stable number. For a reversal, link a new entry to the old one. Record a short, checkable rationale. An AI suggestion alone does not establish why the original author chose a design.

## 001 | Keep assignment preview separate from commit

**Status** Proposed rationale for an existing design. Based on source inspection at d79b84e. Original author intent is unknown.

**Problem** Operators need to inspect allocations without consuming agency capacity.

**Evidence** The [preview controller](../backend/server/src/main/java/com/example/backend/controller/dca/CaseAssignmentPreviewController.java) describes a no-write operation. The [commit service](../backend/server/src/main/java/com/example/backend/service/dca/CaseAssignmentCommitService.java) explicitly saves capacity and case data. Inspection alone cannot prove preview has no side effects.

| Option | Operator review | Cost |
| --- | --- | --- |
| Preview then commit | Review before saving | Capacity may change between calls |
| Assign immediately | No review before saving | Fewer requests, but a mistaken allocation may need reversal |

**GPT recommendation** Keep the two steps because an operator can reject a proposal before it changes ownership. Recheck capacity at commit time. Verify the current implementation before assuming it does this.

**Verification plan** Preview twice and compare stored case and capacity values. Then change capacity between preview and commit and check that the agency cannot be overallocated. Neither test has been run for this entry.

**Revisit when** The product explicitly requires automatic assignment without operator approval.

## Copy for the next decision

- ID, title, date, owner and status (proposed, accepted or superseded)
- Problem and measurable constraint
- Evidence with source links and assumptions
- Options compared on the same criteria
- GPT recommendation and its main downside
- Human decision and reason, or pending
- Test command, expected outcome, actual outcome and PR link
- Revisit condition
