import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ colorScheme: "light", locale: "en-US", reducedMotion: "reduce", timezoneId: "UTC" });

const pages = [
  {
    name: "minefield",
    url: "/?lang=en&help=off&seed=7&noGuess=0&first=40",
    ready: '#game [data-cell="40"][data-kind="open"]',
    screenshot: ".play-panel",
  },
  {
    name: "embed builder",
    url: "/builder.html?lang=en",
    ready: "#bld-stage .jr-cell",
    screenshot: ".family-bld-preview section",
  },
  {
    name: "standalone embed",
    url: "/embed/?lang=en&theme=light&seed=7",
    ready: "jirai-board .jr-cell",
    screenshot: "jirai-board",
  },
  {
    name: "documentation",
    url: "/docs/index.html",
    ready: "main#content h1",
    screenshot: "main#content",
  },
] as const;

for (const view of pages) {
  test(`${view.name} meets automated accessibility checks`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto(view.url);
    await expect(page.locator(view.ready).first()).toBeVisible({ timeout: 20_000 });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    ).toEqual([]);
  });

  test(`${view.name} matches its screenshot`, async ({ page }) => {
    test.skip(process.platform !== "linux", "Screenshot baselines use the Linux Chromium image used in CI.");
    await page.clock.setFixedTime(new Date("2026-01-01T00:00:00Z"));
    await page.goto(view.url);
    await expect(page.locator(view.ready).first()).toBeVisible({ timeout: 20_000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect(page.locator(view.screenshot)).toHaveScreenshot(`${view.name.replaceAll(" ", "-")}.png`, {
      animations: "disabled",
    });
  });
}
