# 4. Fix and validate

Change `src/shift.mjs` to the following. Adding 24 before taking the remainder handles midnight wraparound and preserves zero duration for equal hours.

```js
export function shiftMinutes(startHour, endHour) {
  const elapsedHours = (endHour - startHour + 24) % 24;
  return elapsedHours * 60;
}
```

```text
22:00 ── 2 hours ──► midnight ── 6 hours ──► 06:00
                      total 8 hours = 480 minutes
```

```bash
npm run lint
npm test
npm run build
npm run test:smoke
node dist/cli.mjs 22 6
git add src/shift.mjs
git commit -m "fix: handle shifts crossing midnight"
git push
```

```mermaid
sequenceDiagram
  participant D as Developer
  participant P as Same pull request
  participant C as GitHub Actions
  D->>P: Push fix to feature branch
  P->>C: Run Validate for updated PR
  C-->>P: Tests, build and smoke pass
```

```text
$ node dist/cli.mjs 22 6
480 minutes

PR mockup · latest commit
Validate   Successful
Commits    2
```

**Checkpoint** · Three tests pass and the same PR shows green on its latest commit. Continue to [Module 5](05-review.md).
