import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "@playwright/test";

import { frameHeight } from "../demo/snippets.js";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
async function serve(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("http://jirai.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[file.slice(file.lastIndexOf("."))] });
  });
  return errors;
}
const code = (page) => page.locator("#embed-panel pre").first();
const language = async (page, value) => {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${value}"]`).click();
  await page.keyboard.press("Escape");
};

test("Put it in your page follows the field on the page, with Size as its last row, in either language", async ({
  page,
}) => {
  const errors = await serve(page);
  await page.goto("http://jirai.test/?language=en&seed=7");
  await page.locator('#settings select[name="grid"]').selectOption("hex");
  await page.locator('#settings button[type="submit"]').click();
  await expect(page.locator("#board-title")).toHaveText("Hexagonal field");
  await page.locator('[data-family-tabs] [role="tab"][aria-controls="use"]').click();
  await expect(page.locator("#embed-panel jirai-board")).toHaveAttribute("grid", "hex");
  await expect
    .poll(() => page.locator("#embed-panel jirai-board").evaluate((el) => (el.shadowRoot ?? el).childElementCount))
    .toBeGreaterThan(0);
  await expect(code(page)).toContainText('grid="hex"');
  await page.locator('#embed-shape button[data-value="heart"]').click();
  await expect(code(page)).toContainText('shape="heart"');
  await expect(page.locator(".embed-options .fam-row").last().locator("#embed-size")).toHaveCount(1);
  await page.locator('#embed-size button[data-value="320"]').click();
  await expect(code(page)).toContainText('width="320"');
  await expect(page.locator("#put-title")).toHaveText("Put it in your page");
  await language(page, "ja");
  await expect(page.locator("#put-title")).toHaveText("自分のページに入れる");
  await expect(page.locator("#embed-shape-label")).toHaveText("形");
  const card = await page.locator("section.card").boundingBox();
  const footer = page.locator("footer.fam-foot");
  await expect(footer.locator(".fam-notes")).toContainText(
    "盤の作成、ヒント、描画には、Jirai パッケージ（MIT）を使っています。",
  );
  const credits = await footer.boundingBox();
  expect(Math.round(credits.y - card.y - card.height)).toBe(24);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

for (const width of [320, 480, 640]) {
  test(`the frame the code names, ${width} px wide, shows the whole board and its credit`, async ({ page }) => {
    await serve(page);
    await page.setViewportSize({ width, height: frameHeight(width) });
    for (const lang of ["en", "ja"]) {
      await page.goto(`http://jirai.test/embed/?grid=square&width=${width}&lang=${lang}`);
      await expect(page.locator("jirai-board .jr-cell").first()).toBeVisible();
      const credit = page.locator("kazoku-page-credits");
      await expect(credit).toContainText("Jirai");
      const board = await page.locator("jirai-board").boundingBox();
      const line = await credit.boundingBox();
      expect(board.y).toBeGreaterThanOrEqual(0);
      expect(board.y + board.height).toBeLessThanOrEqual(line.y + 1);
      expect(line.y + line.height).toBeLessThanOrEqual(frameHeight(width));
      expect(await page.locator("jirai-board .jr-root").evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
    }
  });
}
