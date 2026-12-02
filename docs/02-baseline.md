# 2. Establish the baseline

```bash
npm ci
npm start -- 9 17
npm run lint
npm test
npm run build
npm run test:smoke
```

```text
$ npm start -- 9 17
480 minutes
$ npm test
✓ daytime shift lasts 480 minutes
✓ equal hours give a zero-duration shift
tests 2 · pass 2 · fail 0
$ npm run build
Built dist/cli.mjs and dist/shift.mjs
$ npm run test:smoke
Build smoke test passed
```

Terminal mockups abbreviate Node's test output. The build copies the two runtime modules into `dist/`. The smoke test runs the packaged CLI as a separate process.

```mermaid
flowchart LR
  A["Install from lockfile"] --> B["Check JavaScript syntax"]
  B --> C["Run unit tests"]
  C -->|Pass| D["Build dist/"]
  C -->|Fail| E["Stop validation"]
  D --> F["Run packaged CLI"]
```

On your fork, open **Actions → CI → Run workflow**, select `main`, and open the resulting **Validate** job. If **Run workflow** is missing, confirm you own the fork or have write access and that Actions are enabled.

**Checkpoint** · You have two passing tests and can point to the matching test step in Actions. Continue to [Module 3](03-red.md).
