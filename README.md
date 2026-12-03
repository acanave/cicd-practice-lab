# CI/CD Practice Lab

[![CI](https://github.com/acanave/cicd-practice-lab/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/acanave/cicd-practice-lab/actions/workflows/ci.yml) [MIT license](LICENSE)

We built this open-source lab so people could practice the work that happens between editing a file and shipping a change. You’ll use a small JavaScript command-line app to see what developers, reviewers, and automated checks each contribute. The exercises run on your machine and in your own GitHub fork, so you have room to experiment.

**Practice scenario.** A worker starts a shift at 10 p.m. and clocks out at 6 a.m. The shift calculator reports **−960 minutes** for an eight-hour shift. Your job is to capture the bug with a failing test, get the fix through review, and download a build you can run.

**Who it’s for.** New developers, students, IT pros getting into DevOps, and anyone who’s seen a red check on a pull request and wondered what to do next. If you’ve opened a terminal and edited a file, you’re ready. Set aside **65–80 minutes** and go [solo](docs/01-setup.md), [pair up](docs/partner.md), or [teach it](docs/instructor.md).

## What runs when you open a pull request?

The [GitHub Actions workflow](.github/workflows/ci.yml) starts a fresh Ubuntu runner with Node.js 22. It installs from the lockfile, checks JavaScript syntax, and runs unit tests with Node’s built-in test runner. If those checks pass, it builds the CLI and smoke-tests the packaged copy by running it as a separate process. If the overnight test fails, the job stops before the build. Push the fix to the same branch and watch that same pull request get a new result.

```mermaid
flowchart LR
  A["Open or update a PR"] --> B["Install and check syntax"]
  B --> C{"Unit tests pass?"}
  C -->|No| D["Red check · build skipped"]
  D -->|"Push a fix to the same branch"| A
  C -->|Yes| E["Build and smoke-test"]
  E -->|"Pass"| F["Review and merge"]
  F --> G["Main runs CI and uploads the build"]
```

**CI** is the feedback loop that turns your pull request red or green. The **delivery** exercise starts after the merge, when a successful push run on `main` publishes a ZIP containing the runnable calculator. That ZIP is the handoff. You can download it, unzip it, and run the exact files the workflow built. The lab ends there, before deployment. [Explore the delivery exercise](docs/06-delivery.md)

## See it on GitHub

These screenshots show what to look for in your own fork. The red and green runs come from the same [demo pull request](https://github.com/acanave/cicd-practice-lab/pull/1).

### 1. Red check after adding the test

In your pull request, open **Checks → Validate**. The red × marks the failed job. Open **Run unit tests** to find the overnight assertion. The build step is skipped. [Open the failed run](https://github.com/acanave/cicd-practice-lab/actions/runs/47037574437)

![GitHub Actions run summary showing Failure and a red × beside Validate on pull request #1.](docs/images/github-red-check.png)

### 2. Green check after pushing the fix

Push the fix to the same branch and open the latest run. Look for **Success** and the green check beside **Validate**. Open the job to see the tests, build, and smoke test pass. [Open the passing run](https://github.com/acanave/cicd-practice-lab/actions/runs/47037709241)

![GitHub Actions run summary showing Success and a green check beside Validate on pull request #1.](docs/images/github-green-check.png)

### 3. Download the build from a successful main run

After merging in your fork, go to **Actions → CI**, open the successful push run for `main`, and scroll to **Artifacts**. Sign in to download **shift-calculator**, then extract the ZIP. The screenshot shows the artifact from a successful push to the public starter. [See the artifact on GitHub](https://github.com/acanave/cicd-practice-lab/actions/runs/47034527977#artifacts)

![GitHub Actions Artifacts panel listing the downloadable shift-calculator build.](docs/images/github-build-artifact.png)

## Get a copy

You’ll need **Git, Node.js 22 or newer with npm, and an editor** such as VS Code. Use a free GitHub account for the hosted pull request and artifact exercises. To practice locally, clone the public starter and run the same test and build commands on your machine.

For the hosted exercises, select **Fork** on GitHub and create a copy under your account. In [partner mode](docs/partner.md), both learners use one shared fork.

### AI-assisted setup

Open your AI coding assistant in the parent folder where you want the lab to live. Paste this prompt with your fork URL. For a local-only rehearsal, use `https://github.com/acanave/cicd-practice-lab.git`.

> Clone `YOUR-FORK-URL` into a new `cicd-practice-lab` folder here. If the folder already exists, ask me where to put the clone. Read `AGENTS.md` and `README.md` in the clone, then tell me how to open a terminal there. From that point on, coach me while I type the lab commands myself.

### Manual setup

Replace `YOUR-USERNAME` with the fork owner’s username. For a local-only rehearsal, use `acanave`.

```bash
git clone https://github.com/YOUR-USERNAME/cicd-practice-lab.git
cd cicd-practice-lab
git remote -v
```

In VS Code, choose **File → Open Folder** and select `cicd-practice-lab`. Open **Terminal → New Terminal**. You can also use `code .` if the VS Code command is on your PATH.

### Run the starter

Start here once the folder is open, regardless of how you cloned it. For hosted practice, open **Actions** in your fork and enable workflows if prompted.

```bash
node --version
npm --version
git --version
npm ci
npm start -- 9 17
npm test
```

You’ll see `480 minutes` for a 9 a.m. to 5 p.m. shift and two passing tests. This is your green baseline. If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm`.

## Six modules

| Module | Time | Evidence to save |
| --- | --- | --- |
| [1. Environment setup](docs/01-setup.md) | 10–15 min | Fork URL and tool versions |
| [2. Establish the baseline](docs/02-baseline.md) | 10 min | Two passing tests and a green run |
| [3. Break it intentionally](docs/03-red.md) | 10–15 min | One failing test and a red PR check |
| [4. Fix and validate](docs/04-green.md) | 10–15 min | Three passing tests and a green check on the same PR |
| [5. Review and merge](docs/05-review.md) | 15 min | Review evidence and merged history |
| [6. Inspect the build](docs/06-delivery.md) | 10 min | A working downloaded artifact |

For a local-only rehearsal, skip the push and pull request steps. Review the diff yourself, switch to `main`, and run `git merge --no-ff feature/overnight-shift`. In Module 6, run the build from your local `dist/` folder.

## Resources and inspiration

- Install the tools and learn the editor. [Git](https://git-scm.com/downloads) · [Node.js](https://nodejs.org/en/download) · [VS Code](https://code.visualstudio.com/docs)
- Practice commits, branches and pull requests. [Pro Git](https://git-scm.com/book/en/v2) · [GitHub Skills](https://skills.github.com/)
- Explore workflows, checks and artifacts. [GitHub Actions docs](https://docs.github.com/en/actions)
- Read the projects that inspired this exercise. [Sam’s pipeline tutorial](https://github.com/masterudia/sturdy-happiness-pipeline-tutorial) · [WorkWindow CI](https://github.com/acanave/WorkWindow/blob/main/.github/workflows/ci.yml)

If you run the lab and find a step that could be clearer, we’d love to know where you got stuck. [Contribute to the lab](CONTRIBUTING.md)

*Some pipelines start with two compadres and a conversation.*
