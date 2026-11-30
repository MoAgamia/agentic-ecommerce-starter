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

## Intent and success criteria

- Use this skill for App Router routes, layouts, metadata, rendering, and React Server/Client boundaries.
- Success means the route follows existing project composition and remains compatible with the installed Next.js version.

## Workflow and recovery

1. Inspect the route, layout, caller tree, package versions, and relevant tests.
2. Decide whether rendering is static, interactive, or mixed; keep the client boundary smallest.
3. Implement the route/component change without introducing a new backend or commerce architecture.
4. Run `pnpm lint`, then `pnpm typecheck`, `pnpm build`, and relevant Playwright checks when warranted.
5. On failure, isolate the exact build/test evidence, correct it, and rerun focused checks.

## Handoffs and guardrails

- Handoff UI implementation details to the React/Tailwind skills and runtime behavior to Playwright.
- Ask for human input only when route behavior or architecture is materially ambiguous.
- Never present an unrun build or browser check as successful.

## Official documentation and version awareness

- Inspect installed versions in `package.json` and `pnpm-lock.yaml`; prefer matching official documentation.
- [Next.js App Router](https://nextjs.org/docs/app)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Image](https://nextjs.org/docs/app/api-reference/components/image)
- [Metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

The essential behavior remains in this skill; official docs verify version-sensitive APIs.
