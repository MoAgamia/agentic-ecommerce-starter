---
name: tailwind
description: Use when implementing or refining responsive styling in the storefront.
---

# Tailwind CSS

- Use the existing Tailwind CSS 3 utility-class approach and established design tokens/utilities in `app/globals.css`.
- Prefer mobile-first responsive variants and reuse the visual language of surrounding components. Keep class lists readable and avoid adding a styling dependency.
- Preserve semantic HTML, keyboard focus visibility, sufficient contrast, and usable touch targets while styling.
- For layout changes, check the affected page at narrow, medium, and wide widths (approximately 320px, 768px, and 1280px) when browser tools are available. Report if visual validation was not possible.
- Avoid unrelated redesigns; tie visual changes to the requested behavior or acceptance criteria.

## Intent and success criteria

- Use this skill for responsive Tailwind styling and refinement in the existing storefront.
- Success means the UI remains accessible, visually coherent, and tied to the requested behavior.

## Workflow and evaluation

1. Inspect nearby components, `app/globals.css`, and the applicable layout.
2. Make a mobile-first change using existing utilities and design language.
3. Verify narrow, medium, and wide layouts when browser tools are available.
4. Run `pnpm lint`; run focused Playwright/browser validation for responsive interactions.
5. Report unperformed viewport or browser checks explicitly.

## Handoff and guardrails

- Coordinate component behavior with React/Next.js and test selectors with Playwright.
- Do not redesign or add styling dependencies outside the requested scope.
- Human review is appropriate for subjective visual approval, not routine implementation details.

## Official documentation and version awareness

- Check installed Tailwind version before applying utilities or configuration patterns.
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Responsive design](https://tailwindcss.com/docs/responsive-design)
- [States](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [Accessibility in Tailwind patterns](https://tailwindcss.com/docs/screen-readers)
