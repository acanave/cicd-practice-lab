# 1. Environment setup

Follow [Get a copy](../README.md#get-a-copy). If Git asks who you are on the first commit, set your author name and your preferred GitHub email in this clone with `git config user.name "Your Name"` and `git config user.email "your-email"`. GitHub offers a noreply address under **Settings → Emails**.

```mermaid
flowchart LR
  U["Public starter on GitHub"] -->|Fork| F["Your practice copy on GitHub"]
  F -->|Clone| L["Working copy on your computer"]
  L -->|Push feature commits| F
```

```text
$ git remote -v
origin  https://github.com/YOUR-USERNAME/cicd-practice-lab.git (fetch)
origin  https://github.com/YOUR-USERNAME/cicd-practice-lab.git (push)
        └─ This owner receives your feature commits.
```

| Where to look | What lives there |
| --- | --- |
| `src/` | Calculator and terminal interface |
| `test/` | Expected calculator behavior |
| `scripts/` | Build, smoke test and a small surprise |
| `.github/workflows/ci.yml` | Instructions for the GitHub runner |
| `dist/` | Generated files after a build |

**Checkpoint** · You can identify where `git push` will send your work. Continue to [Module 2](02-baseline.md).
