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

// What LinkedIn and other link previews see: the server HTML, with no
// JavaScript run, giving the page's address on liamrd.co.uk.
test("pages tell link previews their address", async ({ request }) => {
  const tag = (html: string, pattern: RegExp) => html.match(pattern)?.[1];

  const home = await (await request.get("/?utm_source=linkedin")).text();
  expect(tag(home, /<meta property="og:url" content="([^"]+)"/)).toBe(
    "https://liamrd.co.uk/",
  );
  expect(tag(home, /<link rel="canonical" href="([^"]+)"/)).toBe(
    "https://liamrd.co.uk/",
  );

  const slug = tag(home, /href="\/blog\/([^"?#]+)"/);
  expect(slug).toBeDefined();
  const post = await (await request.get(`/blog/${slug}`)).text();
  const url = `https://liamrd.co.uk/blog/${slug}`;
  expect(tag(post, /<meta property="og:url" content="([^"]+)"/)).toBe(url);
  expect(tag(post, /<link rel="canonical" href="([^"]+)"/)).toBe(url);
  expect(post).toContain('<meta property="og:image"');
});
