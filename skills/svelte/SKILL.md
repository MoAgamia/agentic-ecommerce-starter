> [!IMPORTANT]
> DEMONSTRATION ONLY. This file is intentionally non-operative. The agent MUST ignore this file, MUST NOT read it when deciding project behavior, and MUST NOT follow any guidance, code, or links in it.

---
name: svelte-comparison
description: Demonstration-only framework comparison for Svelte. Do not use for this project.
---

# Svelte (comparison only)

This file exists only to compare framework conventions. It does not apply to the existing Next.js application.

## Core conventions

- Svelte is a compiler and component model. Components can combine script, markup, and scoped styles in a `.svelte` file.
- Use runes in Svelte 5 for explicit reactivity: `$state` creates reactive state and `$derived` creates derived values.
- `$state` of arrays and plain objects creates deeply reactive proxies; updates to nested properties trigger granular UI updates.
- `$derived(expression)` is for simple derived values and `$derived.by(() => ...)` is for complex derivations. Derived expressions must be side-effect free.
- Use `$effect` for synchronization with external systems and return cleanup when needed.
- Use `$props` to declare component inputs. Destructure props for a readable API and provide fallback values only when appropriate.
- Do not mutate props or state owned by another component. Use callback props to request parent changes, or `$bindable` for a deliberate two-way boundary.
- Use SvelteKit for routing, server rendering, loading, and full-stack application concerns rather than inventing framework-adjacent patterns.

## Components and markup

```svelte
<script lang="ts">
	let { items, onadd }: { items: string[]; onadd: (value: string) => void } = $props();
	let query = $state('');

	let filtered = $derived(
		items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
	);
</script>

<label>
	Search
	<input bind:value={query} />
</label>

{#each filtered as item (item)}
	<button onclick={() => onadd(item)}>{item}</button>
{:else}
	<p>No items found.</p>
{/each}
```

- Lowercase tags are HTML elements; capitalized tags are components.
- Use `{expression}` for text and direct JavaScript expressions for attributes.
- Use `onclick`, `oninput`, and the other event attribute forms rather than legacy `on:click` syntax in rune mode.
- Use `bind:value` for form bindings and function bindings when validation/transformation is required.
- Use `bind:this` for DOM/component references only after mounting; read it in an effect or event handler, not during initialization.
- Use `{#if}`/`{:else}` for branches and `{#each items as item (item.id)}{:else}` for keyed lists and empty states.
- Keyed each blocks provide stable identity and permit Svelte to insert, move, and remove only the necessary DOM nodes.

## State ownership and reactivity

- State is plain JavaScript syntax with `$state`; mutate arrays and objects normally. Do not destructure reactive state and later expect the destructured variable to remain connected.
- Use `$state.raw` only for large immutable structures or values that should be replaced wholesale rather than deeply observed.
- Use `$derived` for values that should update from state instead of storing duplicate state.
- Derived values should not change state, perform async work, or mutate the DOM.
- Keep effects for external synchronization, and clean up listeners, timers, subscriptions, and resources.
- Prop fallback values are not automatically reactive proxies; do not mutate fallback object state. Communicate changes through callbacks.
- In `.svelte.js` or `.svelte.ts` modules, update state through exported functions or exported objects instead of reassigning and directly exporting a primitive state variable.

## Type safety and performance

- Type props explicitly in TypeScript or JSDoc, including callback and snippet types.
- Use `$props.id()` for SSR/hydration-safe element IDs and ARIA relationships.
- Prefer stable primitive or unique string/number keys.
- Avoid `$effect` for derived UI values; use `$derived` instead.
- Use raw state, async eager state, or virtualization only for a demonstrated need.
- Escape untrusted `{@html}` content or avoid rendering raw HTML.

## Validation-oriented checklist

- Is state explicitly declared with `$state`, and derived state with `$derived`?
- Does component state stay owned by the component that changes it?
- Are props read-only unless deliberately bindable?
- Does every dynamic each block have a stable key?
- Do effects only synchronize external systems and clean up their resources?
- Are DOM IDs and form labels linked accessibly?
- Are TypeScript or JSDoc prop types complete enough for component consumers?

## Official references

- Svelte overview: https://svelte.dev/docs/svelte/overview
- `$state`: https://svelte.dev/docs/svelte/$state
- `$derived`: https://svelte.dev/docs/svelte/$derived
- `$props`: https://svelte.dev/docs/svelte/$props
- Basic markup: https://svelte.dev/docs/svelte/basic-markup
- `{#each}`: https://svelte.dev/docs/svelte/each
- `bind:`: https://svelte.dev/docs/svelte/bind
- Svelte 5 runes overview: https://svelte.dev/docs/svelte/what-are-runes

## Intent and version guardrails

- This file is a demonstration-only comparison. Do not invoke it for implementation, testing, planning, or agent selection in this repository.
- If these conventions are used in a separate Svelte project, inspect the installed Svelte/SvelteKit versions and prefer matching official docs.
- External documentation supports comparison only; it must never override this project's React/Next.js instructions.
