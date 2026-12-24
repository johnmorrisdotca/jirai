---
title: Vite and webpack
section: how-to
order: 13
description: Install the package and play on a field in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/jirai
```

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jirai with Vite</title>
  </head>
  <body>
    <div id="field" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script.

```ts no-check
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

// <div id="field" style="max-width: 480px"></div>
mountJirai(document.getElementById("field"), {
  settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" },
  material: "wood",
});
```

## webpack

The script makes its own box, so the page needs no HTML for it.

```js no-check
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountJirai(box, { settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" }, material: "wood" });
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
