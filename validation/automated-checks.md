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
