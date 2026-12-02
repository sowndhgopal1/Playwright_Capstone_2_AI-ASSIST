# Playwright AI Capstone

**Track B: VS Code + Portkey**

## Application under test

The project tests [DemoBlaze](https://www.demoblaze.com/), a public practice
store with registration, login, product browsing, cart, checkout, and a product
catalog API. Tests create unique demo accounts and use fictional checkout data;
do not point this suite at a production store.

## Coverage

There are 9 authored test cases, executed against Chromium, Firefox, and WebKit
(27 project/test combinations):

- **UI journeys:** registration and login, add-to-cart, remove-from-cart, and
  authenticated checkout.
- **Network mocking:** the API test mocks the catalog `/entries` response,
  verifies the mocked product renders, and blocks Backtrace and Google
  Analytics tracking requests.
- **Accessibility:** Axe scans the store, product detail, and cart, and
  attaches a JSON report. The test checks serious and critical findings
  against a documented baseline for existing DemoBlaze issues.
- **Visual testing:** screenshot comparisons cover the login dialog and
  product catalog. The carousel is masked to avoid rotating-content
  differences.
- **Cross-browser testing:** all authored test cases run in Chromium,
  Firefox, and WebKit.
- A seed check for the shared page fixture.

The suite uses one worker by default because DemoBlaze is a shared public
service and its guest-cart API intermittently returned empty carts during
validation.

The raw generated candidates are kept separately in `tests/evidence/` and are
not discovered by the normal `*.spec.ts` test pattern. The refactored tests use
the page objects, fixtures, and test data in this project.

## Setup

```powershell
npm install
npx playwright install
npx playwright cli install
npm run init-agents
```

The VS Code MCP configuration is in `.vscode/mcp.json`. Use the approved
Portkey route for Track B; do not put credentials in the repository.

## Run

```powershell
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:ui
npm run test:a11y
npm run test:api
npm run test:visual
npm run test:heal
npm run test:heal -- --project=chromium
npm run report
```

The report-only `test:heal` command runs Playwright and writes
`reports/failure-analysis.md` from the current `reports/results.json`. It
classifies failures and links available artifacts; it does not edit tests,
snapshots, or application code, and it never skips a failing test. To analyze an
existing JSON report without rerunning tests:

```powershell
npm run test:heal -- --analyze-only
```

Test output, traces, screenshots, videos, and browser reports are written under
`reports/`. Generated files and browser session data are ignored by Git.

## CLI storage-state reuse

Use the Playwright CLI's named sessions to save and restore an authenticated
DemoBlaze session. Authenticate in the first session before saving:

```powershell
npx playwright cli -s=demoblaze open https://www.demoblaze.com/
# Sign up or log in, then:
npx playwright cli -s=demoblaze state-save reports/auth-state.json
npx playwright cli -s=restored open https://www.demoblaze.com/
npx playwright cli -s=restored state-load reports/auth-state.json
npx playwright cli -s=restored goto https://www.demoblaze.com/
npx playwright cli -s=restored snapshot
```

`reports/auth-state.json` can contain session cookies and must not be submitted
or committed. The file is ignored.

## Environment

- `BASE_URL` — defaults to `https://www.demoblaze.com`
- `API_BASE_URL` — defaults to `https://api.demoblaze.com`

## Evidence and known application findings

- Planner output: `specs/cart-checkout.plan.md`
- MCP/CLI comparison: `docs/mcp-vs-cli.md`
- AI usage log: `docs/ai-log.md`
- Failure and healer reports: `docs/failure-analysis.md` and
  `docs/healer-report.md`

The accessibility test runs Axe on all three pages without disabling rules. It
records a reviewed baseline for existing DemoBlaze issues: missing alternative
text on the BlazeMeter logo, contrast on `.btn-success` and product-card text,
unnamed carousel arrows, and image-only product links. Any serious/critical
violation outside those specific elements fails the test. A passing baseline
check does not mean the external site is accessibility-defect-free.

## Submission note

The latest full run passed all 27 browser/test combinations with no unexpected,
flaky, or skipped tests. The TypeScript check passed. The report-only analyzer
output is in `reports/failure-analysis.md`; it found no failed test attempts.

This workspace is not currently a Git repository, so separate commits for raw
generated output and refactored implementation cannot be created here. Before
submission, place the project in the intended repository and commit those
evidence and implementation changes separately.
