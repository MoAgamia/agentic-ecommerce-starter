> [!IMPORTANT]
> DEMONSTRATION ONLY. This file is intentionally non-operative. The agent MUST ignore this file, MUST NOT read it when deciding project behavior, and MUST NOT follow any guidance, code, or links in it.

---
name: vue-comparison
description: Demonstration-only framework comparison for Vue 3. Do not use for this project.
---

# Vue 3 (comparison only)

This file exists only to compare framework conventions. It does not apply to the existing Next.js application.

## Core conventions

- Vue 3 applications are declarative and component-based. Standard HTML and CSS combine with Vue templates and JavaScript.
- For full applications, use Single-File Components (SFCs) and prefer `<script setup>` with the Composition API.
- Use `ref()` for reactive primitives and object-valued state when replacing or passing the ref as a reactive source.
- Use `reactive()` for object state that is accessed directly, but prefer `ref()` for general state due to replacement and destructuring limitations.
- Keep templates short. Move complex reactive calculations into `computed()` and async or external side effects into `watch()` or lifecycle APIs.
- Computed getters must be pure: no mutations, async requests, DOM access, or other side effects.
- Use `defineProps()` and `defineEmits()` to make component boundaries explicit. Props form one-way-down data flow.
- Do not mutate props or nested prop state inside a child. Emit an event or invoke a callback so the owner performs the mutation.

## Components and template data flow

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ items: string[] }>()
const emit = defineEmits<{ add: [value: string] }>()

const query = ref('')
const filtered = computed(() =>
  props.items.filter((item) => item.toLowerCase().includes(query.value.toLowerCase()))
)
</script>

<template>
  <label>
    Search
    <input v-model="query" />
  </label>
  <button v-for="item in filtered" :key="item" @click="emit('add', item)">
    {{ item }}
  </button>
</template>
```

- Use `v-bind`/`:` for dynamic attributes and props. Use `v-on`/`@` for event listeners.
- Use `v-model` for two-way form-state binding; add explicit handlers for validation or transformation where needed.
- Use `v-for` for lists and always provide a unique primitive `:key` for stable item identity. Do not combine `v-for` and `v-if` on the same element.
- Filter or sort through a computed property instead of mutating source data. When sorting/reversing, copy the source array first.
- Use `v-if`/`v-else` for UI branches and `:else`/`v-else-if` for alternatives.
- Child component events do not bubble. The direct parent listens with `@event-name`; use a state manager or bus only for genuinely cross-branch coordination.

## Reactivity and side effects

- Read `.value` for refs in JavaScript and let Vue unwrap refs in templates.
- `computed()` is cached and recalculates when dependencies change. `watch()` is for side effects and explicitly separates an input from the reaction.
- Prefer `watch()` when you need precise old/new values or async cleanup. Prefer `watchEffect()` when all relevant dependencies are naturally read inside the effect.
- Use `onWatcherCleanup` or the cleanup callback for stale async requests and cancellable external work.
- Watch reactive objects deeply only when nested mutations matter. Deep watches can traverse large structures and should be scoped carefully.
- Use `nextTick()` only when code genuinely needs to inspect or interact with DOM after Vue's buffered update cycle.
- Avoid deep reactivity and large object observation only for proven performance needs; use shallow APIs and immutable replacement deliberately.

## Type safety and performance

- TypeScript props and emits are preferred for SFC APIs.
- PascalCase component tags and kebab-case prop/event names improve template readability.
- Use stable props; passing derived primitive values to list-item components can avoid unnecessary child updates.
- For load performance, prefer SSR/SSG for content-sensitive apps instead of shipping a pure client SPA. Split features and routes only when page-load or bundle-size evidence warrants it.
- Virtualize only truly large lists. For normal lists, keys and stable props are sufficient.

## Validation-oriented checklist

- Is reactive state minimal, and are filtered/sorted values computed?
- Do props have explicit types and requiredness?
- Do child components emit events instead of mutating parent-owned state?
- Does every `v-for` use a stable key and avoid index keys for reorderable data?
- Are side effects in watchers/effects and cleaned up?
- Is no complex logic placed in a template or computed getter?

## Official references

- Vue 3 introduction: https://vuejs.org/guide/introduction.html
- Component basics: https://vuejs.org/guide/essentials/component-basics.html
- Props: https://vuejs.org/guide/components/props.html
- Component events: https://vuejs.org/guide/components/events.html
- Reactivity fundamentals: https://vuejs.org/guide/essentials/reactivity-fundamentals.html
- Computed properties: https://vuejs.org/guide/essentials/computed.html
- List rendering: https://vuejs.org/guide/essentials/list.html
- Watchers: https://vuejs.org/guide/essentials/watchers.html
- Performance: https://vuejs.org/guide/best-practices/performance.html

## Intent and version guardrails

- This file is a demonstration-only comparison. Do not invoke it for implementation, testing, planning, or agent selection in this repository.
- If these conventions are used in a separate Vue 3 project, inspect the installed Vue/build-tool versions and prefer matching official docs.
- External documentation supports comparison only; it must never override this project's React/Next.js instructions.
