# Failure Analysis

## Initial migrated Chromium run

The first nine-test Chromium run had 5 passes and 4 failures. The failures were
investigated using the Playwright error contexts and retained traces; none were
resolved by weakening a business assertion.

| Failure | Root cause | Correction and targeted verification |
|---|---|---|
| Catalog API mock rendered no products | The mock returned `LastEvaluatedKey: null`, but DemoBlaze's catalog script reads `LastEvaluatedKey.id` before rendering `Items`. | Returned an object continuation key and reran the API test: 1/1 passed. |
| Checkout showed `Amount: 0 USD` or no cart row in Firefox | The guest `/viewcart` API intermittently returned `{"Items":[]}` after a successful add-to-cart response. The page also calculates its order amount from the asynchronously loaded cart total. | The checkout scenario now registers/logs in, then waits for one cart row and `#totalp` to show `360` before purchasing. The isolated Firefox checkout passed; the earlier targeted Chromium UI/accessibility run passed 5/5. |
| Login and catalog visual comparisons failed | The old baselines represented Sauce Demo, while the intentionally migrated app is DemoBlaze. The new full-page images were 1295x1835 rather than the old 1280x720. | Reviewed the new DemoBlaze screens and regenerated the intended baselines for all three browser projects; visual tests passed 6/6. |
| Accessibility scan found severe issues | The external site has missing alt text on its BlazeMeter logo, contrast issues on `.btn-success` and product-card text, and unnamed carousel/product-image links. | Kept all Axe rules enabled, scanned all three pages, attached the findings, and allowlisted only these reviewed external elements. New severe findings still fail the test. |

## Healer validation

Three temporary breakages were introduced and restored to verify the
report-only analyzer. Their reports, JSON results, screenshots, and traces are
preserved under `reports/healer-evidence/`; see [healer-report.md](./healer-report.md).

The analyzer is diagnostic, not an autonomous repair system. It classifies
the evidence and recommends investigation; a developer must approve and apply
any code change. The final serialized run passed all 27 browser/test
combinations with no unexpected, flaky, or skipped tests. The generated run
report is at `reports/failure-analysis.md`.
