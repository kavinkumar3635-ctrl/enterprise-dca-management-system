# Follow a request

Start with the browser network panel, find the matching controller route and trace the service calls. Record the first persistent write and any transaction boundary. Update this map when a route or responsibility changes.

- The UI uses React and Vite. See [frontend scripts](../frontend/package.json).
- POST /api/dca/assignments/preview reaches [CaseAssignmentPreviewController](../backend/server/src/main/java/com/example/backend/controller/dca/CaseAssignmentPreviewController.java), which calls [fetchPreview](../backend/server/src/main/java/com/example/backend/service/dca/CaseAssignmentPreviewService.java).
- The separate [commit service](../backend/server/src/main/java/com/example/backend/service/dca/CaseAssignmentCommitService.java) saves cases, scores and capacity using dcaTransactionManager.

Exercise: trace one preview response back to the data it reads. Which values could change before commit?
