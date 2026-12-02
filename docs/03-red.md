# 3. Break it intentionally

The calculator needs to support a shift from 22:00 to 06:00. That is eight hours. Add the requirement as a test before changing the calculator.

```bash
git switch -c feature/overnight-shift
```

Append this to `test/shift.test.mjs` and run `npm test`.

```js
test('overnight shift lasts 480 minutes', () => {
  assert.equal(shiftMinutes(22, 6), 480);
});
```

```text
$ npm test
✓ daytime shift lasts 480 minutes
✓ equal hours give a zero-duration shift
✗ overnight shift lasts 480 minutes
  -960 !== 480
  actual:   -960    ← (6 − 22) × 60
  expected: 480    ← (2 hours before midnight + 6 after) × 60
tests 3 · pass 2 · fail 1
```

```bash
git add test/shift.test.mjs
git commit -m "test: specify overnight shift behavior"
git push -u origin feature/overnight-shift
```

Open a PR titled **Support overnight shifts** from the feature branch. Select your **practice fork** as both base and head repository, with `main` as the base. GitHub may initially suggest the public upstream repository. Once the PR opens, find **Checks → Validate → Run unit tests** and save the red run link before pushing the fix.

```text
PR mockup · base YOUR-USERNAME:main ← compare YOUR-USERNAME:feature/overnight-shift
Validate           Failed
  Run unit tests   Failed    ← open this step for the assertion
  Build            Skipped
  Smoke test       Skipped
```

**Checkpoint** · Only the new test fails, and you can explain why the build was skipped. Leave the PR open and continue to [Module 4](04-green.md).
