import { expect, test } from "@playwright/test";

// The key landing sections are present on the homepage.
test("landing shows the FAQ and waitlist sections @critical", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "常见问题" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /预约体验 Daolyn/ })).toBeVisible();
});
