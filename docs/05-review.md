# 5. Review and merge

Open **Files changed** and verify that the overnight test asserts 480 and the fix keeps equal hours at zero. Use **Commits** to find the red and green commits, and **Checks** to verify the latest **Validate** result. In [partner mode](partner.md), have the reviewer submit a review using **Files changed → Review changes**. Solo learners can record a self-review comment.

| Quality gate | What it enforces |
| --- | --- |
| Require a pull request | Changes to `main` go through a PR |
| Require the reported **Validate** status check | The current revision must pass CI |
| Require one approval | A second person must approve |

If your practice repository supports rulesets or branch protection, try requiring the pull request and the observed **Validate** check for `main`. Add required approval only in partner mode. A red check is visible even when no rule enforces it. When rules are unavailable, use the checklist as your manual gate.

After green checks and review, choose **Create a merge commit** so both exercise commits appear in history.

```bash
git switch main
git pull --ff-only origin main
npm test
git log --oneline --graph --all -10
```

```text
*   Merge pull request       main
|\
| * Fix midnight handling    green · 3 pass
| * Add overnight test       red   · 1 fail
|/
*   Establish baseline       green · 2 pass
```

**Checkpoint** · Local `main` passes all three tests and includes both feature commits. Continue to [Module 6](06-delivery.md).
