---
name: cart-flow
description: Use when implementing or validating product selection, cart quantities, totals, or removal in the storefront.
---

# Cart Flow

## Current behavior

- `CartProvider` in `context/CartContext.tsx` owns cart state and is mounted by `app/layout.tsx`.
- `addItem(product)` adds a product or increments the existing item's quantity. `removeItem(productId)` removes that product.
- The header count is the sum of item quantities; the total is the sum of each price times its quantity.
- State is in memory only and resets on a full page reload. There is no checkout or persistence layer.

## Implement and verify

- Reuse `Product`, `CartItem`, and the `useCart` context API; keep totals derived from cart items rather than maintaining duplicate mutable totals.
- Preserve the key flow: add product, update header count, open `/cart`, and display the product and quantity. Include remove, repeated-add, empty-cart, and total behavior when affected by the request.
- Use the existing test hooks where appropriate: `add-to-cart-btn`, `cart-count`, and `cart-item`. Prefer accessible selectors when they identify the control clearly.
- Focus E2E coverage in `tests/e2e/cart.spec.ts`; use Playwright assertions and avoid fixed waits.

Do not introduce local storage, server APIs, inventory logic, or payment behavior unless explicitly requested.

## Intent and success criteria

- Use this skill when product selection, quantities, totals, removal, or cart navigation may change.
- Success means stable product IDs, derived counts/totals, and observable cart behavior remain correct.

## Workflow and task decomposition

1. Identify affected operations and acceptance criteria.
2. Inspect `CartContext`, callers, product data, `/cart`, and existing E2E tests.
3. Implement or test the smallest cart behavior change.
4. Run lint and relevant cart E2E/type/build checks.
5. Capture failures and iterate up to three cycles before reporting a blocker.

## Handoffs and guardrails

- Coordinate React state boundaries with the React/Next.js skills and browser assertions with Playwright.
- Require human input only for new commerce behavior or scope that changes the current no-backend design.
- Never claim persistence or checkout behavior that does not exist.

## Evaluation and observability

- Verify initial count, repeated add, header count, `/cart` item/quantity, removal, empty state, and totals where in scope.
- Report exact Playwright commands and outcomes, not inferred test success.

## Official documentation

- [React Context](https://react.dev/reference/react/useContext)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Playwright locators and assertions](https://playwright.dev/docs/locators)
