# Automated failure analysis

Generated: 2026-12-02T10:36:45.086Z

Tests: 0 expected, 1 unexpected, 0 flaky, 0 skipped.

This report is diagnostic only. It does not modify tests, snapshots, or application code.

## Failed tests (1)

### api\network.spec.ts › mock the product API and block third-party tracking — chromium

- Location: `api/network.spec.ts:5`
- Classification: **Assertion or test-data mismatch**
- Triage: Check the fixture, mock response, and expected behavior. Do not change the expected business value just to match incorrect data.
- Artifacts:
- [screenshot](./healer-evidence/mock-data-verified/api-network-mock-the-produ-58e91--block-third-party-tracking-chromium/test-failed-1.png)
- [video](./healer-evidence/mock-data-verified/api-network-mock-the-produ-58e91--block-third-party-tracking-chromium/video.webm)
- [error-context](./healer-evidence/mock-data-verified/api-network-mock-the-produ-58e91--block-third-party-tracking-chromium/error-context.md)
- [trace](./healer-evidence/mock-data-verified/api-network-mock-the-produ-58e91--block-third-party-tracking-chromium/trace.zip)

Error excerpt:

```text
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#tbodyid .card').locator('.card-title a')
Timeout: 5000ms
- Expected  - 1
+ Received  + 1

  Array [
-   "Playwright Mock Phone",
+   "Wrong mock product",
  ]

Call log:
  - Expect "toHaveText" locator('#tbodyid .card').locator('.card-title a') with timeout 5000ms
  - waiting for locator('#tbodyid .card').locator('.card-title a')
    5 × locator resolved to 0 elements
    8 × locator resolved to 1 element

```

