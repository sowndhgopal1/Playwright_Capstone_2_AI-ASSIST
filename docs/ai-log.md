# AI Usage Log

Track B: VS Code + the approved Portkey route. MCP and CLI were used for
DemoBlaze discovery and evidence gathering. Generated output was reviewed and
refactored before it became part of the maintained suite.

| # | Tool | Prompt / task | Produced | Decision |
|---|---|---|---|---|
| 1 | VS Code AI | Establish the Track B Playwright project structure | Framework plan and initial POM/testdata layout | Accepted with edits |
| 2 | Playwright MCP | Explore registration, login, product catalog, cart, and checkout | Page snapshots and observed selectors | Accepted after verifying with live behavior |
| 3 | Playwright MCP | Inspect the catalog API | `/entries` request and response shape | Used to design a real network mock |
| 4 | Planner | Plan registration and cart/checkout scenarios | `specs/cart-checkout.plan.md` | Reviewed and scoped to the required journeys |
| 5 | Generator | Generate registration/login and add-to-cart candidates | `tests/evidence/*.raw.ts` | Kept as raw evidence; refactored into maintained tests |
| 6 | VS Code AI | Migrate page objects and fixtures to DemoBlaze | POMs, fixtures, and generated user data | Accepted after browser validation |
| 7 | Playwright CLI | Register/login in a named session and reuse browser state | Saved and restored storage state | Verified in a separate named session; state file ignored |
| 8 | Playwright test runner | Mock the product catalog API | A failing test with no catalog cards | Fixed the mock continuation key to match the live API contract |
| 9 | Playwright test runner | Exercise checkout with the live demo store | Guest cart was intermittently empty in Firefox; the earlier Chromium run also exposed an unloaded zero total | Use a newly authenticated cart and wait for its row and total before purchase |
| 10 | Axe + Playwright | Audit store, product detail, and cart | Reviewed external-site findings attached to test results | Kept specific element/rule baselines; no rules are disabled |
| 11 | Playwright test runner | Validate visual snapshots after the app migration | Sauce Demo snapshots mismatched DemoBlaze pages | Regenerated baselines for the intended DemoBlaze UI |
| 12 | Report-only failure analyzer | Inspect temporary locator, synchronization, and wrong-mock-data failures | Per-exercise JSON, analysis, screenshot, video, and trace evidence under `reports/healer-evidence/` | Kept the business assertions; manually reviewed and restored each injected change |
| 13 | Playwright test runner + TypeScript | Final cross-browser and static validation | 27/27 browser/test combinations passed with no flaky or skipped tests; `tsc --noEmit` passed | Confirmed the suite after serializing tests and authenticating all cart journeys |

The project does not claim that the report-only analyzer is an autonomous
AI repair agent. It did not infer the synchronization root cause from the
assertion mismatch alone; trace review supplied that diagnosis. The analyzer
preserves failures and points to evidence without changing assertions or
snapshots.
