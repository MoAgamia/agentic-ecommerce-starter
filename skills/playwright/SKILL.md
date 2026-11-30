---
name: playwright
description: Use when writing or running browser tests for storefront behavior and user-visible UI.
---

# Playwright E2E

- Keep end-to-end tests under `tests/e2e/`. `playwright.config.ts` sets the base URL to `http://localhost:3000`, targets Chromium, and manages the development server.
- Assert user-visible behavior with Playwright's `expect` and auto-waiting. Prefer accessible roles and names; use stable `data-testid` hooks when needed.
- Avoid `waitForTimeout`, selectors tied to styling or DOM structure, and dependencies on external network services.
- Isolate each test's starting state and verify the requested outcome, including relevant counts, item details, and empty states.
- Run `pnpm test:e2e` for the suite or the narrowest Playwright selection that covers the change. The configured trace policy is `on-first-retry`; report the command and actual result.

Update the test only when needed to exercise changed behavior. Do not weaken assertions to make a failing test pass.

## Intent and success criteria

- Use this skill for browser-test creation, execution, diagnosis, and focused browser validation.
- Success means tests are deterministic, observable, maintainable, and report actual outcomes.

## Workflow and recovery

1. Read implementation, acceptance criteria, `playwright.config.ts`, and nearby tests.
2. Select accessible locators or stable existing hooks.
3. Add the fewest tests that cover meaningful behavior and edge cases.
4. Run lint after test edits, then the focused test and relevant broader suite.
5. Separate app failures, assertion defects, and environment failures; retry only with evidence and a targeted change.

## Handoffs and guardrails

- Browser validation hands off to the browser-validator role for direct visual or responsive evidence when available.
- Frontend corrections hand back to the frontend-developer role or implementation owner.
- Stop after three implementation/verification cycles and report unresolved evidence.

## Official documentation and version awareness

- Inspect the installed Playwright version before relying on API behavior.
- [Locators](https://playwright.dev/docs/locators)
- [Assertions](https://playwright.dev/docs/test-assertions)
- [Best practices](https://playwright.dev/docs/best-practices)
- [Tracing](https://playwright.dev/docs/trace-viewer)
- [Web server configuration](https://playwright.dev/docs/test-webserver)
