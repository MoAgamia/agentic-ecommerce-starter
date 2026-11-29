import { test, expect } from "@playwright/test";
test("add product to cart increments cart count", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("cart-count")).toHaveText("0");
  await page.getByTestId("add-to-cart-btn").first().click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
});
test("added product appears on the cart page", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("add-to-cart-btn").first().click();
  await page.getByRole("link", { name: /cart/i }).click();
  await expect(page.getByTestId("cart-item")).toHaveCount(1);
});

test("displays all products initially", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("product-grid").getByRole("heading")).toHaveCount(6);
});

test("searches product names", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search products").fill("Classic Tee");
  await expect(page.getByRole("heading", { name: "Classic Tee" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Denim Jacket" })).toHaveCount(0);
});

test("search is case-insensitive", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search products").fill("canvas sneakers");
  await expect(page.getByRole("heading", { name: "Canvas Sneakers" })).toBeVisible();
});

test("shows an empty state for no matching products", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search products").fill("nonexistent product");
  await expect(page.getByRole("status")).toContainText("No products found");
});

test("filters footwear products", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Footwear" }).click();
  await expect(page.getByRole("heading", { name: "Canvas Sneakers" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Classic Tee" })).toHaveCount(0);
});

test("filters accessory products", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Accessories" }).click();
  await expect(page.getByRole("heading", { name: "Leather Belt" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Wool Beanie" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Classic Tee" })).toHaveCount(0);
});

test("search and category filters work together", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Clothing" }).click();
  await page.getByLabel("Search products").fill("denim");
  await expect(page.getByRole("heading", { name: "Denim Jacket" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Classic Tee" })).toHaveCount(0);
});

test("clearing search restores products in the selected category", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Clothing" }).click();
  await page.getByLabel("Search products").fill("denim");
  await expect(page.getByRole("heading", { name: "Denim Jacket" })).toBeVisible();
  await page.getByLabel("Search products").clear();
  await expect(page.getByRole("heading", { name: "Classic Tee" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Denim Jacket" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cotton Socks (3-pack)" })).toBeVisible();
});

test("adding a filtered product updates the cart count", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Accessories" }).click();
  await page.getByLabel("Search products").fill("beanie");
  await page.getByTestId("add-to-cart-btn").click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
});
