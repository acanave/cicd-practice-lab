# CI/CD Practice Lab

[![CI](https://github.com/acanave/cicd-practice-lab/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/acanave/cicd-practice-lab/actions/workflows/ci.yml) [MIT license](LICENSE)

Take a small JavaScript shift calculator from a failing test to an approved pull request and a downloadable build. This local-first training lab needs Git, Node.js 22 or newer with npm, and an editor such as VS Code. GitHub and a free account are needed for hosted checks and review. Light experience opening a terminal and editing files is enough. Allow 65–80 minutes.

```mermaid
flowchart LR
  A["Clone your practice fork"] --> B["Confirm the green baseline"]
  B --> C["Add an overnight test on a feature branch"]
  C --> D["Open PR and observe red"]
  D --> E["Fix and push to the same PR"]
  E --> F["Review green and merge"]
  F --> G["Download the main-branch build"]
```

## Get a copy

### AI-assisted setup

Fork the lab in your GitHub account for the hosted exercises. Open your AI coding assistant in the parent folder where you want the lab to live. Paste this prompt with your fork URL. For a local-only rehearsal, use `https://github.com/acanave/cicd-practice-lab.git`.

> Clone `YOUR-FORK-URL` into a new `cicd-practice-lab` folder here. If the folder already exists, ask me where to put the clone. Read `AGENTS.md` and `README.md` in the clone, then tell me how to open a terminal there. From that point on, coach me while I type the lab commands myself.

### Manual setup

1. On GitHub, select **Fork** and create a copy under your account. For partner mode, use [one shared practice fork](docs/partner.md).
2. Replace `YOUR-USERNAME` below with the fork owner's username.

```bash
git clone https://github.com/YOUR-USERNAME/cicd-practice-lab.git
cd cicd-practice-lab
git remote -v
```

3. In VS Code, choose **File → Open Folder** and select `cicd-practice-lab`. Open **Terminal → New Terminal**. You can use `code .` if the VS Code command is on your PATH. The lab commands work in macOS/Linux shells, Git Bash, and PowerShell. If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm`.
4. Open **Actions** in your fork and enable workflows if prompted. For local-only practice, skip this step.

```bash
node --version
npm --version
git --version
npm ci
npm start -- 9 17
npm test
```

The calculator prints `480 minutes` and two baseline tests pass. The app uses whole hours on a 24-hour clock. Equal start and end times mean a zero-duration shift.

## Six modules

| Module | Time | Evidence to save |
| --- | --- | --- |
| [1. Environment setup](docs/01-setup.md) | 10–15 min | Fork URL and tool versions |
| [2. Establish the baseline](docs/02-baseline.md) | 10 min | Two passing tests and a green run |
| [3. Break it intentionally](docs/03-red.md) | 10–15 min | One failing test and a red PR check |
| [4. Fix and validate](docs/04-green.md) | 10–15 min | Three passing tests and a green check on the same PR |
| [5. Review and merge](docs/05-review.md) | 15 min | Review evidence and merged history |
| [6. Inspect the build](docs/06-delivery.md) | 10 min | A working downloaded artifact |

Work through the modules solo, try [partner mode](docs/partner.md), or run a session with the [instructor guide](docs/instructor.md). For a fully local rehearsal, clone the public source directly, run the same test and build commands, and use `git merge --no-ff feature/overnight-shift` on your local `main` after reviewing the diff. GitHub-hosted checks and artifact downloads require the fork.

## Resources and inspiration

- Install the tools and learn the editor. [Git](https://git-scm.com/downloads) · [Node.js](https://nodejs.org/en/download) · [VS Code](https://code.visualstudio.com/docs)
- Practice commits, branches and pull requests. [Pro Git](https://git-scm.com/book/en/v2) · [GitHub Skills](https://skills.github.com/)
- Explore workflows, checks and artifacts. [GitHub Actions docs](https://docs.github.com/en/actions)
- Read the projects that inspired this exercise. [Sam’s pipeline tutorial](https://github.com/masterudia/sturdy-happiness-pipeline-tutorial) · [WorkWindow CI](https://github.com/acanave/WorkWindow/blob/main/.github/workflows/ci.yml)

See [Contributing](CONTRIBUTING.md) for improvements to the public lab.

*Some pipelines start with two compadres and a conversation.*
