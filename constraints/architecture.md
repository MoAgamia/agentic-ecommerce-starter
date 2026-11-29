# Architecture Guidelines

## Current application shape

- Use the Next.js 15 App Router. Route pages and the root layout live in `app/`; reusable storefront UI lives in `components/`.
- Keep Server Components as the default. Add a client boundary only for browser state, hooks, or event handlers, and keep it as close as practical to the interactive UI.
- Product catalog data is static in `data/products.ts`. Cart state and cart operations are owned by `CartProvider` and `useCart` in `context/CartContext.tsx`; the provider is mounted by `app/layout.tsx`.
- Cart state is currently in memory and resets on a full page reload. There is no backend, authentication, payment processing, checkout, inventory service, or persistence layer.
- Use Tailwind CSS for styling and `next/image` for product imagery. Remote image hosts must be configured in `next.config.mjs`.
- End-to-end tests live in `tests/e2e/` and use Playwright.

## Boundaries and change discipline

- Keep route-specific composition in the route, shared presentation in components, static product definitions in `data/`, and cart state/operations in the existing cart context.
- Treat product IDs as stable identifiers. Derive cart counts and totals from cart items rather than introducing duplicate mutable state.
- Reuse existing types and modules before adding new abstractions. Avoid dependencies, services, persistence, or infrastructure unless the task calls for them.
- Preserve existing user-visible behavior outside the requested scope. If a change would alter the architecture or add a new system boundary, make that scope explicit.
- Use the `@/` import alias for project modules and follow the existing App Router conventions.
