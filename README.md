# Agentic eCommerce Starter

A minimal Next.js storefront with Tailwind CSS, TypeScript, Playwright tests, and an agentic AI folder structure.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- Product search by name or description
- Category filtering for Clothing, Footwear, and Accessories
- Combined search and category filtering
- In-memory shopping cart

## Testing

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

`pnpm lint:fix` applies ESLint's automatic fixes to supported source and configuration files. Review its changes and rerun `pnpm lint`.

## Project Structure

- `app/` — Next.js App Router pages
- `components/` — UI components
- `context/` — Cart state (React Context)
- `data/` — Product data
- `tests/e2e/` — Playwright tests
- `agents/` — Agent role definitions
- `skills/` — Reusable skills
- `workflows/` — Collaboration workflows
- `constraints/` — Architecture and coding standards
- `validation/` — Human and automated validation

## Agentic Feedback Loop

Use the role playbooks when they add value; not every change needs every role.

```
implement → relevant checks → report
```

For substantial UI work, the frontend-developer and tester roles can coordinate, with browser validation for affected flows when browser access is available. If a relevant check fails, use the evidence to make a focused correction; stop after three implementation/verification cycles and report any remaining blocker. Ask for human input only when a product decision, authorization, or qualitative review is needed.

The files under `agents/` are role playbooks with descriptive metadata; they do not guarantee that a matching agent or tool is available. See `AGENTS.md` for repository guidance and role selection.

## Agent operating model

- Begin with a testable intent and concise success criteria.
- Decompose substantial work; avoid role or orchestration overhead for simple tasks.
- Preserve handoff state: acceptance criteria, changed files, commands, outcomes, and blockers.
- Correct evidence-backed failures and stop after three implementation/verification cycles.
- Ask for human input only for product decisions, authorization, or approval automation cannot determine.
- Report pass, fail, skipped, and unavailable checks distinctly.
