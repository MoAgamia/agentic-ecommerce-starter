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
