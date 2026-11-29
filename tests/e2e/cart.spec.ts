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
  await page.goto("/cart");
  await expect(page.getByTestId("cart-item")).toHaveCount(1);
});
