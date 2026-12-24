---
title: iframe で埋め込む
section: how-to
order: 12
description: 1つの iframe で、ほかのサイトに遊べる盤を表示します。
---

埋め込み用のページは、URL の指定どおりに盤を1つ表示します。自分のページにスクリプトは要りません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jirai in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/jirai/embed/?grid=square&amp;shape=rectangle&amp;material=wood&amp;width=480&amp;lang=en"
  title="Jirai: square"
  width="480"
  height="740"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

| 指定 | 値 | 指定しないとき |
| --- | --- | --- |
| `grid` | `square`、`orthogonal`、`hex`、`wrap` | `square` |
| `shape` | `rectangle`、`heart`、`star`、`hexagon` | `rectangle` |
| `material` | `wood`、`ivory`、`slate` | `ivory` |
| `width` | 100〜2000ピクセル | 枠の幅 |
| `lang` | `en`、`ja` | 英語 |

すべての指定は[埋め込みの説明（英語）](../../embeds.md)を見てください。
