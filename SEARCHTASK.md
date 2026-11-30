# Feature Request: Add Product Search and Category Filtering

## Agent Execution Notice

This file is a task specification, not a standing agent skill or framework override. Follow the repository guidance in `AGENTS.md`, applicable role playbooks, and relevant project skills before implementation.

Implement a complete product search and category-filtering feature in the existing ShopStarter eCommerce application.

## Objective

Allow customers to search products by name or description and filter the product grid by category. The feature must integrate into the existing application architecture rather than replace or unnecessarily refactor it.

## Mandatory preliminary steps

1. Read `AGENTS.md` first and follow its agent-selection matrix.
2. Inspect the relevant agent role files under `agents/`.
3. Read the applicable skills under `skills/`.
4. Read architecture and coding constraints under `constraints/`.
5. Read relevant workflows and validation requirements under `workflows/` and `validation/`.
6. Inspect the existing implementation before changing anything.
7. Identify the primary agent and supporting agents according to the repository instructions.
8. Establish acceptance criteria and a testing plan before implementation.

Do not skip these steps or assume the architecture.

## Functional requirements

### 1. Product search

- Add a search input above the featured product grid.
- Search product names and descriptions.
- Search must be case-insensitive.
- Search must update the visible products as the user types.
- Clearing the search must restore the products allowed by the currently selected category.
- Searching for a non-existent product must display a clear empty-state message.
- The search field must be accessible and have a meaningful label.

### 2. Category filtering

Introduce product categories using the existing product data architecture.

Use these categories:

- All
- Clothing
- Footwear
- Accessories

Assign categories to the existing six products logically.

Add a category selector above the product grid.

- Selecting a category must filter the products.
- Selecting `All` must display all products unless a search query is active.
- Search and category filters must work together.
- Changing the category must not reset the search query.
- Changing the search query must not reset the selected category.

### 3. Product data

- Extend the existing `Product` type to support categories.
- Update existing product data.
- Avoid unnecessary dependencies.
- Preserve the existing product IDs, prices, images and descriptions unless changes are necessary for the feature.

### 4. UI and UX

- Preserve the existing ShopStarter visual design.
- Use Tailwind CSS and existing design conventions.
- Ensure the search and category controls are responsive.
- Ensure the layout works on mobile, tablet and desktop.
- Do not unnecessarily redesign the homepage.
- Include a clear empty state when no products match.
- Do not introduce unnecessary components or abstractions.

## Testing requirements

Use the existing Playwright setup and testing conventions.

Create or update automated tests to verify at minimum:

1. All products are displayed initially.
2. Searching for `Classic Tee` displays the matching product.
3. Searching is case-insensitive.
4. Searching for a nonexistent product displays the empty state.
5. Selecting `Footwear` displays only footwear products.
6. Selecting `Accessories` displays only accessories.
7. Search and category filtering work together.
8. Clearing the search restores the products belonging to the selected category.
9. The existing cart functionality still works.
10. Adding a filtered product to the cart still updates the cart count.

Use the project's existing `data-testid` conventions where appropriate.

Tests must be deterministic. Do not use arbitrary `waitForTimeout` delays.

## Mandatory agent feedback loop

Follow the repository's defined workflow:

`frontend-developer → tester → browser-validator → human`

- The frontend developer implements the feature.
- The tester creates and executes the tests.
- The browser validator performs end-to-end browser validation.
- If validation fails, route the issue back to the frontend developer.
- Repeat the feedback loop, up to the repository's defined limit.
- Do not declare success merely because code was written.

## Required verification commands

Use pnpm. Do not replace pnpm with npm, yarn, bun or another package manager.

Run:

`pnpm typecheck`

`pnpm build`

`pnpm test:e2e`

Run the checks and address failures before declaring the feature complete.

## Constraints

- Do not change the project framework.
- Do not replace the existing architecture.
- Do not introduce dependencies without the required approval.
- Do not alter unrelated features.
- Do not remove existing tests.
- Do not claim a test passed unless it was actually executed and passed.
- Do not claim browser validation occurred unless a real browser validation was performed.
- If a tool, environment or dependency prevents a check from running, report the exact limitation.

## Completion report

When finished, provide:

1. Agent assignments and the reasoning for each.
2. Files inspected.
3. Files created or modified.
4. Implementation summary.
5. Test cases added.
6. Actual commands executed.
7. Actual results of each command.
8. Browser-validation results.
9. Any remaining limitations or failures.
10. A concise summary of how the feedback loop was completed.

Begin by inspecting the repository instructions and architecture. Do not start coding before completing the preliminary steps.