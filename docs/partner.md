# Partner mode

The fork owner invites the partner from the practice repository's **Settings → Collaborators**. After the partner accepts, both people clone the shared fork. Keep the upstream public repository out of the PR base selection.

```mermaid
sequenceDiagram
  participant A as Developer
  participant G as Practice fork
  participant B as Reviewer
  A->>G: Push test and open PR
  G-->>B: Inspect red Validate run
  B->>G: Request changes with failing assertion
  A->>G: Push fix and reply with green evidence
  G-->>B: Review latest commit and approve
  B->>G: Merge after checks pass if authorized
```

1. The developer follows Modules 1–3. The reviewer locates the red test and requests changes, citing `-960` and `480`.
2. The developer follows Module 4 and replies with the green check link. The reviewer checks the latest commit, then approves. The fork owner or authorized collaborator merges.
3. Both learners inspect the artifact. Swap roles and start a fresh rehearsal from the original starter using a fresh practice copy, or follow the replay option in the [instructor guide](instructor.md).

If GitHub blocks an approval because the reviewer authored the PR, check that the reviewer is signed in to their own account. The reviewer can also rehearse the feedback in a comment if approval controls are unavailable.
