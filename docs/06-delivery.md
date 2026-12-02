# 6. Inspect the build and understand delivery

The merge triggers a push run on `main`. In **Actions**, open that successful run and download **shift-calculator** from **Artifacts**. Extract the ZIP, open a terminal in the extracted folder containing `cli.mjs`, and run the artifact.

```bash
node cli.mjs 22 6
```

```text
480 minutes
```

For the local path, run `npm run build` and then `node dist/cli.mjs 22 6` from the repository root. A manual dispatch or PR run validates the build. The upload step runs on a successful push to `main`.

```mermaid
flowchart LR
  subgraph CI["Continuous integration"]
    A["Commit"] --> B["Test, build, smoke-test"]
  end
  subgraph CD["Delivery handoff in this lab"]
    C["Upload validated main build"] --> D["Download and run"]
  end
  B -->|"Successful push to main"| C
  D -.-> E["Live deployment would be a separate step"]
```

| Term | What you would see |
| --- | --- |
| Continuous integration | Automated checks catch the overnight bug and validate the fix |
| Continuous delivery | Validated code is kept ready for release. The downloadable build demonstrates packaging and handoff |
| Continuous deployment | Every qualifying change goes live automatically after the required checks |

WorkWindow applies the same pattern to a larger application, with formatting and lint checks, automated tests, a production build, and Playwright checks. The lab uses syntax checking, Node unit tests, a file-copy build, and a CLI smoke test. [WorkWindow workflow](https://github.com/acanave/WorkWindow/blob/main/.github/workflows/ci.yml)

**Checkpoint** · Run the built calculator and explain which step would have to be added to deploy it.
