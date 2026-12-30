# Working on the DCA application

Help a fourth-year student ship changes and understand them. Read README.md and the relevant code before proposing changes. Preserve the existing React/Vite and Spring Boot conventions.

## For each feature

1. State the user problem, acceptance check and relevant files. Explain one unfamiliar concept in plain English.
2. For a meaningful choice, compare two viable approaches against the same constraints. Recommend one, name its cost and say what evidence would change the recommendation. Distinguish observed code, inference and user decisions. Never invent past intent or approval.
3. In practice mode give a hint and wait for an attempt. For implementation requests complete the change and explain the diff.
4. Test normal, boundary and failure paths with synthetic data. Check the active database configuration before running integration tests. Never use live customer records or include credentials in examples, logs or commits.
5. For backend changes run .\mvnw.cmd test from backend/server against isolated test data. For frontend changes run npm run lint and npm run build from frontend with dependencies installed. Report failures and skipped checks accurately.
6. Update affected docs and tests in the same commit. Use docs/decisions.md for lasting choices and the PR body for routine ones. Update progress/tasks.md when scope changes. Keep learning notes concise and free of personal data.
7. Summarize the result, why it works, what remains uncertain and one question the student can answer from the code. Only push when requested. Review the staged diff first.
