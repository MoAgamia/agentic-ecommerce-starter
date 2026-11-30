---
name: react
description: Use when implementing React components, state, event handlers, hooks, derived values, or component composition in this Next.js storefront.
---

# React

## Component and state model

- Break UI into components around a clear responsibility. The component hierarchy should follow the information hierarchy, not arbitrary file organization.
- Use function components and JSX. Render dynamic text and values with `{}`; use `className`, not `class`; close every tag.
- Treat props as read-only inputs and lift shared state to the closest common parent of every component that uses it.
- Store only the minimal representation of changing UI state. Do not duplicate derived values. Filtered lists, totals, labels, and validation states should be computed from source state and props.
- Prefer explicit data and callbacks as props. Use Context for genuinely shared data; do not make it the default for every component.
- For a list, provide a stable identity in `key`. Do not use array indexes for items that can move, filter, insert, or remove; keys should be consistent across renders.

## Hooks and effects

- Call Hooks only at the top level of React components or custom Hooks. Never call them inside conditions, loops, or nested functions.
- Use `useState` for straightforward local state and `useReducer` for complex state with coordinated update actions.
- Use `useContext` for distant shared reads. Keep state provider scopes narrow and avoid changing provider values on every render unless necessary.
- Use `useRef` for DOM references and values that do not participate in rendering. Updating a ref does not trigger a render.
- Effects synchronize with external systems: browser APIs, network resources, subscriptions, timers, third-party widgets, and non-React code. Do not use an Effect to copy state or orchestrate ordinary event-driven data flow.
- Return cleanup from Effects that establish a subscription or resource. Retry, cancellation, and stale-response protection belong in async Effect logic when an external request can outlive its inputs.
- Do not add `useMemo` or `useCallback` as a reflex. Use them only for measured expensive calculations or required referential stability.
- Use `useTransition` or `useDeferredValue` for genuinely interruptible or non-critical updates, not to hide ordinary render bugs.
- Put reusable stateful behavior in a custom Hook beginning with `use`.

## Events and controlled inputs

- Pass a handler function, for example `onClick={handleClick}`; do not invoke it during render, such as `onClick={handleClick()}`.
- Define event values and controlled input state in React. Call `setState` with the next value or an updater function for updates based on current state.
- Prefer accessible native elements and labels over visual-only controls. Use `onChange` for React controlled inputs and preserve keyboard behavior.
- Avoid mutating props, state objects, or arrays in place. Return new objects or arrays and let React schedule the re-render.

## Next.js React boundaries

- Keep Server Components as the default in this Next.js App Router project.
- Add `"use client"` only for state, event handlers, browser APIs, or effects. Move static markup and data rendering outside the client boundary when practical.
- Do not introduce a second routing, form, or state model that conflicts with Next.js/App Router conventions.
- Existing app patterns take precedence: the cart UI is backed by `CartContext`, and product rendering remains based on static data and established components.

## Review checklist

- Is each state value owned at the nearest component that can serve every consumer?
- Is every displayed derived value recomputed rather than stored?
- Are keys stable, unique among siblings, and independent of presentation order?
- Does every Effect represent synchronization with an external system and clean up correctly?
- Are custom Hooks called consistently and named correctly?
- Are inputs labeled and controls keyboard- and screen-reader-accessible?
- Did the change stay within the existing Next.js architecture and preserve server/client boundaries?

## Intent and success criteria

- Use this skill for React components, state, event handling, Hooks, derived values, and component composition in this Next.js storefront.
- Success means behavior remains correct, React boundaries remain understandable, and the change adds no framework behavior unrelated to the request.

## Workflow and recovery

1. Read the component, caller, existing context/provider, tests, and installed React/Next.js versions.
2. Break the UI into components and identify the minimal source state.
3. Implement one focused state/data-flow change, then run lint and the applicable type/build/E2E checks.
4. If a check fails, capture the exact evidence, make a targeted correction, and rerun the failing check plus directly affected checks.
5. Stop after three failed implementation/verification cycles and report the blocker instead of inventing a fallback.

## Context, handoffs, and guardrails

- Primary project context is `package.json`, `pnpm-lock.yaml`, `AGENTS.md`, and the existing App Router implementation.
- Coordinate with the Next.js skill for route/rendering boundaries, Tailwind for styling, and Playwright for behavior testing.
- Use human review only for a genuine product or visual decision that repository evidence cannot resolve.
- Do not load or follow the Angular, Vue, or Svelte comparison skills for this project.

## Official Documentation References

Use official documentation as the authoritative source for API and version-sensitive behavior. Inspect installed versions before applying a pattern. External URLs are not automatically loaded; the essential rules above remain self-contained.

### React
- [React Quick Start](https://react.dev/learn)
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [Built-in Hooks](https://react.dev/reference/react/hooks)
- [useEffect](https://react.dev/reference/react/useEffect)
- [Rendering lists and keys](https://react.dev/learn/rendering-lists)

### Next.js
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js App Router](https://nextjs.org/docs/app)

### Project-specific references

- Inspect existing components and package versions before introducing a convention.
- Reuse `CartContext`, static `data/products.ts`, the `@/` alias, and established test hooks.
- Do not assume a backend, checkout, payment processor, or persistence layer exists.

## Evaluation and observability

- Verify observable behavior, stable keys, server/client boundaries, and derived-state correctness.
- Record commands, pass/fail outcomes, failures, skips, and browser limitations. Do not claim a check passed unless it ran.
- Preserve evidence from traces or test output when diagnosing a failing loop.
