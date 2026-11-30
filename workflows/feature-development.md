# Feature Development Workflow

Use this workflow proportionally; do not assign every role for a small change.

1. **Understand:** Read the request, relevant source and tests, `AGENTS.md`, and only the applicable skill/constraint documents. Confirm the current storefront behavior and write down concise acceptance criteria.
2. **Implement:** Make the smallest coherent change in the existing Next.js, React, TypeScript, and Tailwind patterns. Keep the scope aligned with static products and in-memory cart behavior unless the request says otherwise.
3. **Test:** Add or update focused tests for new behavior. For every code change, run `pnpm lint` across the project; `pnpm lint:fix` may apply safe automatic fixes, but review its edits and rerun `pnpm lint`. Then run the other relevant checks from `validation/automated-checks.md`, expanding coverage when route, build, or cross-component behavior warrants it.
4. **Inspect UI when relevant:** Use browser validation for changed user-facing flows when a browser is available. Check responsive layout when layout or styling changes; do not make browser validation a universal gate for non-UI changes.
5. **Report:** Summarize changed behavior, files, checks and outcomes, and remaining limitations. Request human input only for unresolved product decisions or explicit sign-off needs.

Use `orchestrator` only for substantial work with meaningful coordination needs. Implementation and test ownership can stay with one agent when that is simpler.

## Intent and success criteria

- Begin with a testable outcome, affected behavior, and measurable completion state.
- Successful completion means source evidence, focused checks, and any relevant browser evidence align with the request.

## Task decomposition

For substantial work:
1. Create independent work packages with explicit scope and acceptance criteria.
2. Assign implementation, tests, and browser validation only when the work warrants separate ownership.
3. Avoid parallel edits to the same file or speculative dependencies.

## Handoffs and state

- Pass acceptance criteria and source context into implementation.
- Pass the implementation summary and observable outcomes into testing.
- Pass the change summary and criteria into browser validation.
- Preserve command outcomes and remaining limitations as handoff state.

## Recovery and feedback

- Correct only evidence-backed failures.
- Rerun the failing check and directly affected checks.
- Stop after three cycles and report the remaining blocker plus evidence.
- Ask for human input only for product judgment or explicit approval.
