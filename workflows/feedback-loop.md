# Verification and Feedback Loop

1. Compare the implementation with the written acceptance criteria and inspect test/build output.
2. When a relevant check fails, capture the specific assertion, error, or browser observation. Distinguish product defects from test or environment problems.
3. Make a targeted correction, then rerun the failing check and any directly affected checks. Do not loosen a valid assertion or retry unchanged work without new evidence.
4. Stop after three implementation/verification cycles. If the criteria still fail, report the remaining failure and evidence for the user rather than continuing an open-ended loop.
5. On success, report what was verified and what was not. Request human review only when a product decision, visual judgement, or explicit approval remains necessary.

Browser verification applies to relevant interactive or visual changes when a browser is available; it is not a required step for every documentation, test-only, or non-UI change.
