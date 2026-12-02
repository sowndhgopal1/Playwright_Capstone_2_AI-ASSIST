# MCP versus CLI comparison

| Area | Playwright MCP | Playwright CLI |
|---|---|---|
| Main use | Interactive discovery, snapshots, and failure investigation | Repeatable browser actions and named-session state reuse |
| Context | Page, console, and network information in tool responses | Command history, page snapshots, and explicit session names |
| Trace/debug | Inspect the live page and its requests | Capture traces and inspect requests from a terminal session |
| Best fit | Explore uncertain flows and confirm app behavior | Replay a known journey and persist browser storage state |

## MCP exploration

MCP exploration confirmed the DemoBlaze signup/login dialogs, catalog and cart
journey, checkout form, and `GET https://api.demoblaze.com/entries`. The catalog
response includes `Items` and an object-valued `LastEvaluatedKey`; the
continuation key is required by the site's catalog-rendering script.

## CLI session and storage-state reuse

The named `demoblaze` CLI session was used to register and log in with a
throwaway account. Its browser state was saved and then loaded in a separate
named session, which displayed the authenticated welcome link after navigation.
The storage file is ignored and must not be submitted.

```powershell
npx playwright cli -s=demoblaze open https://www.demoblaze.com/
# Complete signup/login in the browser.
npx playwright cli -s=demoblaze state-save reports/auth-state.json
npx playwright cli -s=restored open https://www.demoblaze.com/
npx playwright cli -s=restored state-load reports/auth-state.json
npx playwright cli -s=restored goto https://www.demoblaze.com/
npx playwright cli -s=restored snapshot
```

MCP was preferable for confirming undocumented page/API behavior. CLI was
preferable for reproducible session actions and storage-state persistence. No
token or timing metrics were collected, so none are claimed.
