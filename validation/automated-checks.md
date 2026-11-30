# Automated Checks

Run the smallest set of checks that directly covers the change. Do not imply a check ran if it did not.

## Available scripts

| Command | What it checks |
|---|---|
| `pnpm lint` | ESLint across supported project source and configuration files; fails on warnings |
| `pnpm lint:fix` | Applies safe ESLint automatic fixes across supported project source/config files |
| `pnpm typecheck` | TypeScript via `tsc --noEmit` |
| `pnpm build` | Next.js production build |
| `pnpm test:e2e` | Playwright E2E suite in Chromium |

`pnpm lint` scans all supported project code/config files, including application code, tests, and root JavaScript/TypeScript configuration. It intentionally excludes dependencies, generated output, and test/build artifacts. ESLint does not lint Markdown, JSON, or YAML with this configuration. `pnpm lint:fix` changes files in place; inspect its diff and always rerun `pnpm lint` to verify. Playwright's configured web server launches with `npm run dev` at `http://localhost:3000`.

## Selecting checks

- Every change that adds or edits code lines: run `pnpm lint` for the whole project and fix all errors and warnings before handoff. `pnpm lint:fix` can handle safe automatic fixes; review those changes and rerun `pnpm lint`.
- Documentation-only edits: no build or test is needed unless a documentation check exists.
- TypeScript or component logic changes: run `pnpm lint` and `pnpm typecheck`; run focused E2E tests when user-visible behavior changes.
- Route, rendering, or Next.js configuration changes: run `pnpm build` and the relevant E2E tests.
- Cart flow changes: run the relevant cart E2E tests; run typecheck/build as appropriate to the code touched.
- For important UI changes, perform browser validation when available. It supplements automated checks and is not a substitute for them.

Report each command and its actual outcome. Include failures, skips, and environment limitations without a success-shaped fallback.

## Intent and success criteria

- The goal is to select the smallest sufficient check set for the acceptance criteria.
- A check is successful only when the command actually ran and the result is known.

## Task decomposition

- Code behavior: lint plus typecheck and focused tests/build as applicable.
- UI behavior: lint plus focused E2E and browser validation when available.
- Documentation-only: no project check unless repository-specific documentation validation exists.

## Handoff and observability

- Report command, scope, outcome, duration or retry status if available, and any artifact.
- Distinguish pass, fail, skipped, not run, and blocked-by-environment.
- Send a failing implementation assertion back to frontend ownership with exact output.
- Send failing test assumptions back to tester ownership with traces or focused output.

## Recovery and iteration limit

- Correct one evidence-backed issue at a time.
- Rerun the failing check plus direct dependents.
- Stop after three implementation/verification cycles and report unresolved evidence.
