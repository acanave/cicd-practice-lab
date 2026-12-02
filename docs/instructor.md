# Instructor guide

Before class, confirm both learners have Node.js 22 or later, npm, Git, an editor, and working GitHub access. In partner mode, check that the invitation was accepted and the shared fork can run Actions. Keep a local copy available for offline rehearsal.

| Module | Facilitation prompt | Answer or evidence |
| --- | --- | --- |
| Setup | Where does your push go? | The fork URL shown by `git remote -v` |
| Baseline | What runs from a clean checkout? | Install, syntax check, two unit tests, build, smoke test |
| Red | What triggered CI, and which step failed? | A PR targeting main triggers Validate. The overnight assertion got −960 |
| Green | Why does adding 24 work? | The remainder wraps midnight and preserves a zero-length equal-hour shift |
| Review | Which revision does the green check cover? | The latest PR revision. The previous red run is still in Actions |
| Delivery | Can a learner run what CI built? | Yes. Extract the artifact and run the packaged CLI with 22 and 6 |

Pause on the red run before anyone shows the fix. Ask the reviewer to point out the skipped build. After the fix, have the developer show both run links and the reviewer explain what they checked before approving.

## Replay after a merge

For a second rehearsal in the same fork, find the original starter commit with `git log --reverse --oneline main`. On GitHub, make a fresh branch named `replay-main` from the starter commit, then enable it as a CI target by committing a change on `replay-main` that adds it to both workflow branch lists. For the artifact exercise, also allow `refs/heads/replay-main` in the upload condition. Clone or fetch the new branch, branch from it, use a new feature branch name, and target `replay-main` as the PR base. Use a fresh practice repository from the starter when you want to repeat the original instructions verbatim.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| No PR run | Confirm Actions are enabled in the fork and the PR base is the fork's `main` |
| Local tests pass but PR is red | Confirm the fix was committed and pushed. Open the latest run and read the first failing step |
| Artifact missing | Check that the run was a successful push to `main`, then scroll to Artifacts on the summary |
| Downloaded CLI fails to import | Extract the archive and keep `cli.mjs` and `shift.mjs` together |
| Ruleset option unavailable | Review and enforce the same gates manually during the exercise |
