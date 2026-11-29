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
