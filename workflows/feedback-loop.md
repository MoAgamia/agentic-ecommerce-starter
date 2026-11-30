# Verification and Feedback Loop

1. Compare the implementation with the written acceptance criteria and inspect test/build output.
2. When a relevant check fails, capture the specific assertion, error, or browser observation. Distinguish product defects from test or environment problems.
3. Make a targeted correction, then rerun the failing check and any directly affected checks. Do not loosen a valid assertion or retry unchanged work without new evidence.
4. Stop after three implementation/verification cycles. If the criteria still fail, report the remaining failure and evidence for the user rather than continuing an open-ended loop.
5. On success, report what was verified and what was not. Request human review only when a product decision, visual judgement, or explicit approval remains necessary.

Browser verification applies to relevant interactive or visual changes when a browser is available; it is not a required step for every documentation, test-only, or non-UI change.

## Intent and success criteria

- The loop exists to verify observable acceptance criteria, not to create unbounded retries.
- A successful loop has passing evidence or an accurately reported limitation.

## Handoff protocol

- `frontend-developer` → tester: change summary, acceptance criteria, and files touched.
- `tester` → browser-validator: test status and direct user flows still requiring browser evidence.
- Any failure → implementation owner: exact assertion/error/observation and affected scope.
- Return unresolved issues to human review only for a product decision or unavailable evidence.

## State and observability

- Maintain one issue record with the failing condition, evidence, attempted correction, rerun, and outcome.
- Do not retry an unchanged hypothesis; change only after identifying new evidence or test/configuration defects.
- Keep traces, screenshots, command output, and browser observations as evidence when available.

## Learning loop

- Record recurring failures or ambiguous conventions only where they improve future repository guidance.
- Update the relevant skill or constraint after repeated evidence, not after an isolated mistaken assumption.
