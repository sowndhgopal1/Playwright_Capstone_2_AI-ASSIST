# Automated failure analysis

Generated: 2026-12-02T10:40:00.806Z

Tests: 0 expected, 1 unexpected, 0 flaky, 0 skipped.

This report is diagnostic only. It does not modify tests, snapshots, or application code.

## Failed tests (1)

### seed.spec.ts › seed: catalog loads through the shared page fixture — chromium

- Location: `seed.spec.ts:3`
- Classification: **Locator issue**
- Triage: Verify the locator against the current page snapshot and use a stable role, label, or documented selector.
- Artifacts:
- [screenshot](./healer-evidence/locator-final/seed-seed-catalog-loads-through-the-shared-page-fixture-chromium/test-failed-1.png)
- [video](./healer-evidence/locator-final/seed-seed-catalog-loads-through-the-shared-page-fixture-chromium/video.webm)
- [error-context](./healer-evidence/locator-final/seed-seed-catalog-loads-through-the-shared-page-fixture-chromium/error-context.md)
- [trace](./healer-evidence/locator-final/seed-seed-catalog-loads-through-the-shared-page-fixture-chromium/trace.zip)

Error excerpt:

```text
Error: expect(locator).toBeVisible() failed

Locator: locator('#tbodyid .missing-card').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#tbodyid .missing-card').first() with timeout 5000ms
  - waiting for locator('#tbodyid .missing-card').first()

```

