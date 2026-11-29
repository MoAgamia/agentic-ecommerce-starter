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
