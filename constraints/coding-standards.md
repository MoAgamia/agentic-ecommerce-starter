# Coding Standards

## TypeScript and React

- Follow the strict TypeScript configuration in `tsconfig.json`. Give values and APIs useful types; avoid `any`, unsafe assertions, and non-null assertions when a type guard or clearer type is practical.
- Use immutable React state updates and derive values such as cart totals from their source data. Do not duplicate state that can be computed reliably.
- Follow the existing component export and prop patterns. Add explicit return types when they clarify an exported or complex API; do not add redundant annotations solely for uniformity.
- Use `"use client"` only where client-side state, hooks, browser APIs, or event handlers require it.

## UI and accessibility

- Prefer semantic HTML, accessible names, keyboard-operable controls, visible focus states, and appropriate image alternative text.
- Use Tailwind CSS utilities and responsive patterns already present in the project. Avoid unrelated redesigns and styling dependencies.
- Use `next/image` for product imagery. Add any new remote image host to `next.config.mjs` only when needed.
- Prefer accessible role/name selectors in tests. Add or retain `data-testid` only when a stable test hook is useful; do not add one to every interactive element by default.

## Quality and verification

- Keep changes focused, readable, and consistent with nearby code. Reuse existing types, helpers, and conventions instead of duplicating logic.
- Do not silently hide failures or invent fallback behavior that looks successful. Surface errors through the existing behavior or an explicit, appropriate error path.
- After writing or editing code, run `pnpm lint` across the project and resolve all errors and warnings. `pnpm lint:fix` may be used for safe automatic fixes; review its changes and rerun `pnpm lint`.
- Run `pnpm typecheck`, `pnpm build`, and focused Playwright tests as applicable to the change. Report checks that were not run and any failures accurately.

## Intent and task decomposition

- Translate the request into observable acceptance criteria before editing.
- Change the smallest coherent set of files and add focused tests only for behavior that can regress.

## Context and handoffs

- Read nearby implementation, types, tests, and applicable skills before applying patterns.
- Hand UI changes to frontend ownership, test additions to tester ownership, and browser evidence to browser validation when supported.
- Escalate consequential or ambiguous product behavior instead of choosing a silent fallback.

## Recovery and observability

- Preserve exact command output for failures.
- Never weaken assertions or hide errors to achieve a passing result.
- Stop after three implementation/verification cycles and report unresolved blockers.
