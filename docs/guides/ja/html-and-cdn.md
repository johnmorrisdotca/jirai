---
title: 素の HTML と CDN
section: how-to
order: 11
description: jsDelivr か unpkg のスクリプト1つで、素のページに盤を置きます。
---

ビルドは要りません。CDN のモジュールスクリプト1つで `<jirai-board>` 要素が使えるようになり、タグを書くと遊べる盤が表示されます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jirai from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jirai@0/dist/element-define.js"></script>
<jirai-board grid="square" shape="rectangle" material="wood" width="480"></jirai-board>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jirai from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/jirai@0/dist/element-define.js"></script>
<jirai-board grid="square" shape="rectangle" material="wood" width="480"></jirai-board>
  </body>
</html>
```

## 注意

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- URL にはメジャーバージョン（`@0`）を指定します。
- デモの「自分のページに入れる」で盤の種類を選ぶと、そのタグが表示されます。
