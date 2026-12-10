import { expect, test } from "@playwright/test";

// Runs against the real Sanity dataset.
test("home lists posts and opens one when clicked", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("banner")).toContainText("Liam Dawson");

  const firstPost = page.getByRole("main").getByRole("link").first();
  const title = (await firstPost.textContent())?.trim() ?? "";
  expect(title).not.toBe("");

  await firstPost.click();

  await expect(page).toHaveURL(/\/blog\/[^/]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  // Header photo is shown and its reveal animation completes.
  await expect(
    page.getByRole("article").getByRole("img").first(),
  ).toBeVisible();
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.playState === "finished"),
  );
  await expect(page).toHaveTitle(new RegExp(title.replace(/[()]/g, "\\$&")));
});

test("unknown posts return 404", async ({ page }) => {
  const response = await page.goto("/blog/this-post-does-not-exist");
  expect(response?.status()).toBe(404);
});
