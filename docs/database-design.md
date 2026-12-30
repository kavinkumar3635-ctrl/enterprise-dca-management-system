# Data design

For every changed entity record the mapped table, identifier, relationships, constraints, transaction manager, migration and rollback plan. Verify names in entity mappings and migrations before documenting them.

## Assignment writes

CaseAssignmentCommitService.commit calls save on dcaCaseRepository, casePriorityScoreRepository and dcaCapacityRepository. It declares dcaTransactionManager.

Check that each repository participates in the intended transaction. In an isolated test, cause a failure after the first write and check persisted values from a fresh transaction. Record the result here. This check is pending.
