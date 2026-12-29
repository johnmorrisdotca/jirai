import { expect, test } from "@playwright/test";

test("the builder keeps all nine formats, the field controls, the preview and the three actions", async ({ page }) => {
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(17);
  await expect(page.locator("#opt-size button")).toHaveText(["small", "medium", "large"]);
  await expect(page.locator("jirai-board")).toHaveCount(1);
  await expect(page.locator("#bld-stage jirai-board")).toBeVisible();
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('[slot="actions"]')).toHaveText(["Copy a link to this field", "Start again"]);
  await expect(panel.locator('[part="note"]')).toHaveText(
    "The code always includes columns, rows and display size. The iframe and its URL also include the language.",
  );
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('cols="9"');
  await expect(code).toContainText('rows="9"');
  await expect(code).toContainText('size="medium"');
  await expect(panel.locator('[part="credits"]')).toContainText("Jirai is open source under the MIT licence.");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?.*size=medium/);
});

test("copying a field keeps its chosen tab and size, and starting again restores the preview", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  await page.locator('#opt-size [data-value="small"]').click();
  await panel.getByRole("tab", { name: "iframe URL" }).click();
  await expect(code).toContainText("size=small");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /size=small/);
  await panel.locator('[part="copy"]').click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(await code.textContent());
  await page.getByTestId("bld-link").click();
  await expect(page.getByTestId("bld-copied")).toHaveText("The link is copied.");
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toBe(page.url());
  await expect(page).toHaveURL(/#make=board&.*size=small&.*show=url/);
  await page.reload();
  await expect(panel.getByRole("tab", { name: "iframe URL" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#bld-stage jirai-board")).toHaveAttribute("size", "small");
  await page.getByTestId("bld-reset").click();
  await expect(page.locator("#bld-stage jirai-board")).toHaveAttribute("size", "medium");
  await expect(code).toContainText("size=medium");
});

test("an invalid date preserves the clipboard even when Copy is pressed immediately", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const copy = panel.locator('[part="copy"]');
  await expect(panel.locator('[part="code"]')).toContainText("jirai-board");
  await page.evaluate(() => navigator.clipboard.writeText("Keep this"));
  await page.evaluate(() => {
    const daily = document.querySelector<HTMLInputElement>("#opt-daily")!;
    const button = document.querySelector("#bld-embed")!.shadowRoot!.querySelector<HTMLButtonElement>('[part="copy"]')!;
    daily.value = "2026-02-30";
    daily.dispatchEvent(new Event("input", { bubbles: true }));
    button.click();
  });
  await expect(page.getByTestId("bld-note")).toContainText("Use a real UTC date");
  await expect(panel.locator('[part="code"]')).toHaveText("");
  await expect(copy).toBeDisabled();
  await expect(panel.locator('[part="open"]')).toBeHidden();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Keep this");
  await page.getByTestId("bld-reset").click();
  await expect(panel.locator('[part="code"]')).toContainText("jirai-board");
  await expect(copy).toBeEnabled();
  await expect(panel.locator('[part="open"]')).toBeVisible();
});

test("the play link stays hidden until the field has room for its mines", async ({ page }) => {
  await page.goto("/builder.html?lang=en#make=board&cols=3&rows=3&mines=10");
  const panel = page.getByTestId("bld-embed");
  const open = panel.locator('[part="open"]');
  await expect(page.getByTestId("bld-note")).toContainText("Choose a valid field");
  await expect(panel.locator('[part="code"]')).toHaveText("");
  await expect(open).toBeHidden();
  await expect(open).not.toHaveAttribute("href", /.*/);
  await page.locator("#opt-mines").fill("1");
  await expect(open).toBeVisible();
  await expect(open).toHaveAttribute("href", /cols=3&rows=3&mines=1/);
});

test("the play link and iframe URL use the page language unless the field sets its own", async ({ page }) => {
  await page.goto("/builder.html?lang=ja#make=board&cols=9&rows=9&size=medium&show=url");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const open = panel.locator('[part="open"]');
  await expect(code).toContainText("lang=ja");
  const url = (await code.textContent())!;
  await expect(open).toHaveAttribute("href", url.replace("https://johnmorrisdotca.github.io/jirai/", ""));
  await page.locator('#opt-lang [data-value="fr"]').click();
  await expect(code).toContainText("lang=fr");
  await expect(open).toHaveAttribute("href", /lang=fr/);
});

test("the shared builder writes each format in Japanese without page overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage jirai-board [data-cell]")).toHaveCount(81);
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  const panel = page.getByTestId("bld-embed");
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('[part="note"]')).toHaveText(
    "コードには列数、行数、表示の大きさが必ず入ります。iframeとそのURLには言語も入ります。",
  );
  await expect(panel.locator('[slot="actions"]')).toHaveText(["この盤へのリンクをコピー", "最初からやり直す"]);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("Jirai は MIT ライセンスのオープンソースです。");
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const expected = format === "url" || format === "iframe" ? "/embed/" : "jirai-board";
    await expect(panel.locator('[part="code"]')).toContainText(expected);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("daily fields repeat after the same first opening and events cross shadow roots", async ({ page }) => {
  await page.goto("/embed/?daily=2026-10-09&controls=off&size=small");
  const board = page.locator("jirai-board");
  await board.locator('[data-cell="40"]').click();
  await expect(board.locator('[data-cell="40"]')).toHaveAttribute("data-kind", "open", { timeout: 20000 });
  const before = await board.evaluate((element) => (element as unknown as { game(): unknown }).game());
  await page.reload();
  await board.locator('[data-cell="40"]').click();
  await expect(board.locator('[data-cell="40"]')).toHaveAttribute("data-kind", "open", { timeout: 20000 });
  expect(await board.evaluate((element) => (element as unknown as { game(): unknown }).game())).toEqual(before);
  const detail = await page.evaluate(async () => {
    const { defineBoard } = await import("../dist/element.js");
    defineBoard("article-minefield");
    defineBoard("article-minefield");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const board = document.createElement("article-minefield");
    board.setAttribute("controls", "no");
    shadow.append(board);
    return await new Promise((resolve) => {
      document.addEventListener(
        "jirai-change",
        (event) => {
          const custom = event as CustomEvent;
          resolve({
            composed: custom.composed,
            bubbles: custom.bubbles,
            detail: JSON.parse(JSON.stringify(custom.detail)),
          });
        },
        { once: true },
      );
      (board as unknown as { play(cell: number, mark: boolean): void }).play(0, true);
    });
  });
  expect(detail).toMatchObject({ composed: true, bubbles: true, detail: { status: "ready" } });
});

test("reflected aliases preserve appearance changes and legacy dimensions", async ({ page }) => {
  await page.goto("/embed/?width=12&height=10&controls=false&label=%3Cimg%3E&theme=dark");
  const board = page.locator("jirai-board");
  await expect(board.locator("[data-cell]")).toHaveCount(120);
  await expect(board).toHaveAttribute("aria-label", "<img>");
  expect(await board.locator("img").count()).toBe(0);
  const result = await board.evaluate((element) => {
    const b = element as unknown as {
      play(cell: number, mark: boolean): void;
      game(): { marks: string[] };
      options: unknown;
      noGuess: unknown;
      progress: () => string;
      pieces: unknown;
    };
    b.play(0, true);
    b.options = { onChange: () => undefined };
    b.pieces = "flowers";
    return { mark: b.game().marks[0], pieces: element.getAttribute("pieces"), progress: typeof b.progress };
  });
  expect(result).toEqual({ mark: "flag", pieces: "flowers", progress: "function" });
  await board.evaluate((element) => {
    const b = element as unknown as { cols: unknown; rows: unknown; noGuess: unknown; width: unknown };
    b.cols = 9;
    b.rows = 9;
    b.noGuess = "off";
    b.width = 320;
  });
  await expect(board.locator("[data-cell]")).toHaveCount(81);
  expect(await board.evaluate((element) => element.style.width)).toBe("320px");
});

test("copied iframe forwards JSON detail and ignores malformed parameters", async ({ page, baseURL }) => {
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage [data-cell]")).toHaveCount(81);
  const panel = page.getByTestId("bld-embed");
  await panel.getByRole("tab", { name: "iframe", exact: true }).click();
  const code = (await panel.locator('[part="code"]').textContent())!
    .replaceAll("https://johnmorrisdotca.github.io/jirai/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  await page.route(`${baseURL}/article.html`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',event=>messages.push(event.data));</script>${code}`,
    }),
  );
  await page.goto("/article.html");
  const frame = page.frameLocator("iframe");
  await expect(frame.locator("[data-cell]")).toHaveCount(81);
  await frame.locator('[data-cell="40"]').click();
  await expect(frame.locator('[data-cell="40"]')).toHaveAttribute("data-kind", "open", { timeout: 20000 });
  await expect
    .poll(() =>
      page.evaluate(() =>
        (window as unknown as { messages: { type: string }[] }).messages.some((m) => m.type === "jirai-change"),
      ),
    )
    .toBe(true);
  const child = page.frames().find((f) => f.url().includes("/embed/"))!;
  expect(
    await child.evaluate(
      () =>
        document.documentElement.scrollHeight <= innerHeight &&
        document.documentElement.scrollWidth <= innerWidth &&
        localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("/embed/?cols=900&rows=-1&grid=bad&daily=2026-02-30&width=Infinity&progress=bad");
  await expect(page.locator("[data-cell]")).toHaveCount(81);
  await expect(page.locator("jirai-board")).not.toHaveAttribute("daily", /.*/);
  await expect(page.locator("jirai-board")).not.toHaveAttribute("width", /.*/);
});
