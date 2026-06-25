Playwright Smoke Test — Expected Output

Preconditions
- Dev server running at http://localhost:3000
- `@playwright/test` installed (dev dependency).

Install (if needed):

```bash
npm i -D @playwright/test
npx playwright install --with-deps
```

Run the smoke test:

```bash
npx playwright test tests/smoke.spec.ts --project=chromium
```

Expected terminal output (short):

- Playwright starts and runs the test file.
- You should see a summary similar to:

```
Running 1 test using 1 worker
  ✓  tests/smoke.spec.ts: (chromium) › scenes smoke flow (2s)

1 passed (2s)
```

Expected artifacts:
- `tests/artifacts/scene-0.png`
- `tests/artifacts/scene-1.png`
- `tests/artifacts/scene-2.png`
- `tests/artifacts/scene-3.png`

What the test asserts (expected app state):
- Debug panel is visible in top-right.
- Initial scene index is `0` (Loader).
- After pressing Next 3x, the scene index advances to `3` (Envelope).
- No fallback overlay with text "Animations failed to start" is visible.
- Screenshots are produced for manual visual verification.

If any assertion fails, the Playwright output will indicate the failed expectation and a trace with a screenshot automatically (see Playwright report).

Notes
- If `@playwright/test` is not available or you prefer a quick smoke-run, you can instead open http://localhost:3000 and use the Debug Panel's Next/Prev/Toggle Anim controls. The Debug Panel should show each scene index and name as you step through.
