---
name: nextjs
description: Use when changing routes, layouts, rendering, metadata, or components in this Next.js storefront.
---

# Next.js App Router

- Use the existing Next.js 15 App Router under `app/`; keep route-specific UI with its route and shared UI in `components/`.
- Prefer Server Components. Add `"use client"` only for state, effects, browser APIs, or event handlers; keep client boundaries as small as practical.
- Use the existing `@/` TypeScript alias for project imports. Follow the established component and metadata patterns.
- Use `next/image` for product imagery. Remote images are currently permitted from `images.unsplash.com` by `next.config.mjs`; update that configuration only if a requested image host requires it.
- The root layout supplies metadata, `CartProvider`, `Header`, and `Footer`. Preserve that shared composition when changing routes.
- After every code edit, run `pnpm lint`; it checks all supported project source/config files and is configured to fail on warnings. Use `pnpm lint:fix` for safe automatic fixes, review the edits, then rerun `pnpm lint`.
- Verify code changes with `pnpm typecheck` and `pnpm build` as relevant. For route or interactive behavior, also run the focused Playwright E2E tests.

Do not infer that a backend, route handlers, authentication, or checkout exists; inspect the implementation and keep the requested scope explicit.
