import { expect, test } from "@playwright/test";

// The homepage loads and shows the hero. "/" redirects to /zh-hans; Playwright
// follows it, so we just assert the title + hero heading are there.
test("homepage loads with the BaZi hero @critical", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Daolyn/);
  // Two headings mention 八字命盘 (hero + a section); the hero is the first one.
  await expect(page.getByRole("heading", { name: /八字命盘/ }).first()).toBeVisible();
});
