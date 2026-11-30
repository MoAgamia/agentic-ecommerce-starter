# Agent Guide

## Project at a glance

This repository is a small eCommerce storefront starter built with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, and Playwright. Product data is static in `data/products.ts`. Cart state is held in React Context in `context/CartContext.tsx` and is in-memory: it resets on a full page reload. There is no backend, authentication, payment processing, checkout, or cart persistence.

The main routes are `/` (featured products) and `/cart`. Shared UI lives in `components/`; the root layout provides the cart context, header, and footer. Keep changes aligned with this intentionally small demo rather than assuming production commerce services exist.

## Working principles

- Read the relevant source, tests, and existing guidance before changing behavior. Confirm assumptions against the code.
- Make the smallest change that satisfies the request. Preserve existing behavior outside its scope; do not add dependencies or files unless the user asks or the task requires them.
- Keep server components as the default. Use client components only where browser state, hooks, or event handlers are needed.
- Treat product IDs, cart quantities/totals, and accessible UI behavior as important user-facing contracts. Add or update focused tests for behavior changes.
- Every time you add or modify application, test, or configuration code, run `pnpm lint` before handing off and fix all reported errors and warnings. Use `pnpm lint:fix` for safe automatic fixes when helpful, review its changes, then rerun `pnpm lint`.
- Do not claim a check passed unless it was run; report relevant failures and checks that could not be run.
- Delegate only substantial, independent work. Keep delegated tasks bounded, provide acceptance criteria, and integrate results against the actual code. Do not start a fixed agent chain for a small or single-file task.

## Intent and success criteria

- Start by identifying the requested outcome, affected files, and observable acceptance criteria.
- Success means the repository behavior is correct, applicable checks actually run and pass or are reported accurately, and no unrelated feature or architecture is changed.

## Task decomposition and handoffs

1. Read repository guidance and only applicable role/skill/constraint documents.
2. Split substantial independent work only when ownership is clear and files can be edited safely.
3. Use `frontend-developer` for implementation, `tester` for focused automated coverage, `browser-validator` for direct browser evidence, and `orchestrator` only for meaningful cross-area coordination.
4. Hand back concrete acceptance criteria and observed failure evidence rather than vague status updates.

## State and recovery

- Keep acceptance criteria, changed files, commands, outcomes, and blockers visible in the final handoff.
- When a check fails, distinguish implementation defects, test defects, and environment limitations.
- Make a targeted correction and rerun directly affected checks. Stop after three implementation/verification cycles; report unresolved blockers instead of continuing indefinitely.

## Human guardrails

- Ask for human input for materially different product behavior, consequential architecture, authorization, or explicit approval.
- Do not interrupt for choices resolvable from existing implementation and repository conventions.

## Evaluation and observability

- Use lint for every code/test/config edit.
- Select typecheck, build, E2E, and browser validation according to the change; documentation-only edits need no build unless a documentation check exists.
- Every final report must separate pass, fail, skip, and unavailable checks.

## Validation commands

Use the repository's pnpm scripts:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm build
pnpm test:e2e
```

`pnpm lint` runs ESLint across supported project source and configuration files and fails on warnings. `pnpm lint:fix` applies ESLint's automatic fixes across those files; inspect the resulting changes and rerun `pnpm lint`. Generated output, dependencies, and test/build artifacts are excluded. `pnpm test:e2e` runs Playwright. Its `webServer` starts the app with `npm run dev`, uses `http://localhost:3000`, and reuses an existing server outside CI.

Run the narrowest checks that cover the change, then run broader checks when needed. For UI changes, use browser validation when a browser is available and the change warrants it; otherwise state that it was not performed. The Playwright project currently targets Chromium.

## Agent roles

| Work | Role |
|---|---|
| UI, component, route, or cart implementation | `agents/frontend-developer/role.md` |
| Focused automated test work | `agents/tester/role.md` |
| Interactive browser verification | `agents/browser-validator/role.md` |
| Substantial cross-area coordination | `agents/orchestrator/role.md` |

These role files are playbooks, not executable or automatically discoverable agent profiles. Their YAML front matter is descriptive metadata; it does not guarantee that a matching agent or tool is available. Use a specialist only when it adds value; the implementing agent remains responsible for integrating and validating the change.

## Skills

Consult the relevant playbook under `skills/` for cart behavior, Next.js conventions, Playwright, or Tailwind. Use only the guidance relevant to the task.
