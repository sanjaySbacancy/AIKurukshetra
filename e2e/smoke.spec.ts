import { expect, test } from "@playwright/test";

test("landing page renders primary call to action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /create account/i })).toBeVisible();
  await expect(page.getByText(/single command center/i)).toBeVisible();
});
