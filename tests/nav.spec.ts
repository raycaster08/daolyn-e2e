import { expect, test } from "@playwright/test";

// The blog link in the nav actually navigates to the blog.
test("nav opens the blog @critical", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "博客" }).first().click();
  await expect(page).toHaveURL(/\/blog/);
});
