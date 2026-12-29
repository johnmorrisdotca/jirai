import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("http://jirai.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
  return errors;
}
async function language(page, code) {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${code}"]`).click();
  await page.keyboard.press("Escape");
}
for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = await serve(page);
    await page.goto(`http://jirai.test${path}?lang=ja&seed=42`);
    const menu = page.locator("header kazoku-menu.fam-menu");
    const phone = (await page.evaluate(() => window.innerWidth)) < 700;
    const docs = (phone ? menu.locator(".fam-menu-pages a") : page.locator("header nav > a")).and(
      page.locator('[data-say="pageDocs"]'),
    );
    if (phone) await menu.locator("button.opener").click();
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    if (phone) await page.keyboard.press("Escape");
    await language(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    if (path === "/builder.html") {
      await expect(page.locator('#bld-embed [part="docs"]')).toHaveAttribute("href", "docs/index.html");
    }
    await language(page, "ja");
    if (path === "/builder.html") {
      await expect(page.locator('#bld-embed [part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
    }
    if (phone) await menu.locator("button.opener").click();
    await docs.click();
    await expect(page).toHaveURL("http://jirai.test/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = await serve(page);
  await page.goto("http://jirai.test/api.html");
  await expect(page.locator("main h1")).toHaveText("Jirai API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(40);
  await page.locator("#main-newGame h3 a").click();
  await expect(page.locator("main h1")).toContainText("newGame");
  await expect(page.locator("main")).toContainText("settings");
  await page.locator("header .lang button.lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  const menu = page.locator("header kazoku-menu.fam-menu");
  const phone = (await page.evaluate(() => window.innerWidth)) < 700;
  if (phone) await menu.locator("button.opener").click();
  const links = phone ? menu.locator(".fam-menu-pages a") : page.locator("header nav > a");
  await links.and(page.getByRole("link", { name: "デモ", exact: true })).click();
  await expect(page.locator("#game .jr-board")).toBeVisible();
  expect(errors).toEqual([]);
});
