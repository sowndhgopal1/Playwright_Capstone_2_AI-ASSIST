# Playwright Healer Report

## Mode

The project healer is report-only. `npm run test:heal` runs Playwright and
classifies failures in `reports/failure-analysis.md`; it does not edit code,
change snapshots, or skip tests. The three experiments below validate its
diagnostic behavior. Each injected defect was restored before final testing.

## Controlled breakages

| Breakage | Observed failure | Report-only verdict | Evidence |
|---|---|---|---|
| Stale locator: temporarily changed the product-card selector to `.missing-card`. | The seed test could not find a visible product card. | Correctly identified a locator issue and recommended checking the live page/stable selector. Restored `#tbodyid .card` in `InventoryPage`. | [Analysis](../reports/healer-evidence/locator-final/analysis.md), [results](../reports/healer-evidence/locator-final/results.json), [trace](../reports/healer-evidence/locator-final/seed-seed-catalog-loads-through-the-shared-page-fixture-chromium/trace.zip) |
| Synchronization: temporarily removed the cart-row and total assertions before checkout. | Checkout used the cart's initial zero total and displayed `Amount: 0 USD`. | Classified the value mismatch as an assertion/data issue. Manual trace review identified the missing cart-load synchronization. Restored state-based checks; no fixed delay was added. | [Analysis](../reports/healer-evidence/synchronization/analysis.md), [results](../reports/healer-evidence/synchronization/results.json), [trace](../reports/healer-evidence/synchronization/ui-cart-and-checkout-complete-checkout-with-test-data-chromium/trace.zip) |
| Wrong mocked data: temporarily returned `Wrong mock product` while retaining the expected product assertion. | The UI rendered the wrong product title and the API test failed. | Correctly identified an assertion/test-data mismatch and advised checking the mock without changing the expected product. Restored the fixture title. | [Analysis](../reports/healer-evidence/mock-data-verified/analysis.md), [results](../reports/healer-evidence/mock-data-verified/results.json), [trace](../reports/healer-evidence/mock-data-verified/api-network-mock-the-produ-58e91--block-third-party-tracking-chromium/trace.zip) |

The analyzer does not automatically repair failures. In particular, the
synchronization experiment required trace-based reasoning beyond its generic
assertion/data classification. Its output is evidence and guidance, not a
claim that an AI agent changed the test.

The subsequent full browser run exposed a separate DemoBlaze guest-cart issue:
Firefox received an empty `Items` array from `/viewcart` after `/addtocart`
returned 200. All cart journeys now authenticate, and checkout waits for its
row and total. The final single-worker cross-browser run passed all 27 tests
with no unexpected, flaky, or skipped tests. This confirms the maintained
suite is currently green, not that the analyzer performs automatic repairs.
