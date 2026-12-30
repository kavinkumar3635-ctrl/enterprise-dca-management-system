# Push code with its explanation

From the repository root in PowerShell, start with a clean working tree. Replace the sample branch and paths with your own.

```powershell
git status -sb
git switch main
git pull --ff-only origin main
git switch -c feature/assignment-preview
```

Make the change. Run the relevant checks in [AGENTS.md](../AGENTS.md). Add the implementation, its tests and the matching documentation together. Use the actual paths shown by git status.

```powershell
git status --short
git add -p -- backend/server/src frontend/src docs
git diff --cached --check
git diff --cached
git commit -m "Explain the change in one sentence" -m "Explain the constraint, trade-off and checks performed."
git push -u origin HEAD
```

git add -p selects changes in tracked files. For new files use git add -- followed by each exact filename before reviewing the staged diff. Stop if credentials, real case data or unrelated edits appear.

Open a pull request targeting main. Use the [PR template](../.github/pull_request_template.md). Link the decision entry and include test results. If a push is rejected, fetch and inspect the branch history before reconciling changes. Avoid force pushing.
