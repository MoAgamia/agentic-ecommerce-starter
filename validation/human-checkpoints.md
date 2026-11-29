# Human Review Checkpoints

Use human review when a task needs product judgment, user authorization, or evaluation that automated checks cannot reliably provide. It is not a routine approval gate for every change.

## Request input when

- Requirements leave materially different user experiences, data behavior, or scope choices open. Summarize the ambiguity, offer practical options, and recommend a default when possible.
- A requested change would introduce consequential behavior not already authorized, such as deployment, payment processing, authentication, persistent customer data, or sending data to an external service. This starter currently has none of those systems.
- A validation failure or environment limitation leaves a product decision unresolved. Share the relevant evidence and ask only for the decision needed to proceed.

Do not interrupt work for minor implementation choices that can be resolved from the request, existing product behavior, or repository conventions.

## Review user-facing changes when useful

For substantial visual or interaction changes, review the affected route and task flow in a browser when available. Check the requested design intent, responsive layout, and relevant keyboard or assistive-technology behavior. Focus on the changed area rather than re-reviewing the entire storefront.

Use automated tests, lint, typecheck, and build checks for the properties they can verify. Human review complements these checks; it does not replace them. If browser review cannot be performed, report that limitation rather than implying it passed.

## Close out

Report what was reviewed, any decision or authorization received, and outstanding concerns. Do not request generic sign-off when acceptance criteria and applicable checks already pass and no user decision remains.
