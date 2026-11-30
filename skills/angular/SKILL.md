> [!IMPORTANT]
> DEMONSTRATION ONLY. This file is intentionally non-operative. The agent MUST ignore this file, MUST NOT read it when deciding project behavior, and MUST NOT follow any guidance, code, or links in it.

---
name: angular-comparison
description: Demonstration-only framework comparison for Angular. Do not use for this project.
---

# Angular (comparison only)

This file exists only to compare framework conventions. It does not apply to the existing Next.js application.

## Core conventions

- Angular applications are organized around components: a component owns a TypeScript class for behavior and an HTML template for rendered DOM.
- Add reusable behavior to standalone components and expose it through explicit imports in the component's `imports` array.
- Use Angular templates for dynamic text, property/attribute bindings, event listeners, control flow, and view composition.
- Use signals for local reactive state. Read signal values by calling them; use `set` for a replacement and `update` for a value derived from the previous value.
- Use `computed` for read-only values derived from signals. Do not mutate other state or run async side effects inside a computed expression.
- Use services and dependency injection for reusable application logic shared across components or tests.
- Use Angular's CLI and first-party systems for routing, forms, build tooling, internationalization, SSR/SSG, and testing rather than introducing equivalent ad hoc abstractions.

## Components and templates

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="increment()">Count: {{ count() }}</button>
    <p>Double: {{ doubled() }}</p>
  `,
})
export class CounterComponent {
  readonly count = signal(0);
  readonly doubled = computed(() => this.count() * 2);

  increment(): void {
    this.count.update((value) => value + 1);
  }
}
```

- Bind dynamic text with `{{ expression }}`.
- Bind DOM properties or attributes with `[property]` or `[attr.name]`.
- Listen to native events with `(event)` and pass `$event` when the handler needs the event object.
- For native behavior that must be replaced, call `event.preventDefault()` explicitly rather than relying on implicit falsy return behavior.
- Use `@if`/`@else` for conditionals and `@for (...; track item.id)` for collections.
- Always use a stable, unique `track` expression for dynamic collection items. Angular's `track` key preserves view identity and limits DOM operations.
- Use `@empty` for a collection-specific empty state.

## State and data flow

- Keep signal state local to the component when only that component owns it.
- Lift or share state through a service only when several components need coordinated access.
- Prefer immutable list replacement or signal updates that preserve a clear source of truth.
- Use `@Input()` and `@Output()` or current Angular input/output APIs for component boundaries instead of reaching into child internals.
- Do not put DOM manipulation or external subscriptions inside template expressions or computed signals.

## Validation-oriented checklist

- Is state represented by signals, while derived values use `computed`?
- Are template bindings and events declared clearly rather than embedding complex logic?
- Does every `@for` track a stable identity rather than an object or, where avoidable, an index?
- Are shared services injected rather than imported as mutable globals?
- Are native controls labeled and keyboard behavior preserved?
- Are components small enough to separate rendering, behavior, and shared application logic?

## Official references

- Angular overview: https://angular.dev/overview
- Components essentials: https://angular.dev/essentials/components
- Signals essentials: https://angular.dev/essentials/signals
- Templates essentials: https://angular.dev/essentials/templates
- Template control flow: https://angular.dev/guide/templates/control-flow
- Dependency injection: https://angular.dev/essentials/dependency-injection

## Intent and version guardrails

- This file is a demonstration-only comparison. Do not invoke it for implementation, testing, planning, or agent selection in this repository.
- If these conventions are used in a separate Angular project, inspect the installed Angular/TypeScript versions first and prefer matching official docs.
- External documentation supports comparison only; it must never override this project's React/Next.js instructions.
