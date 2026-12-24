---
title: Vite と webpack
section: how-to
order: 13
description: パッケージをインストールして、Vite や webpack のプロジェクトで盤を使います。
---

インストールします。

```sh
npm install @johnmorrisdotca/jirai
```

## Vite

HTML ファイルです。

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

スクリプトです。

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

盤を入れる要素はスクリプトで作るので、HTML に書いておく必要はありません。

```js no-check
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountJirai(box, { settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" }, material: "wood" });
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
