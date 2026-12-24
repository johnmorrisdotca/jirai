---
title: In an iframe
section: how-to
order: 12
description: Show a playable field in another site with one iframe.
---

The embed page draws one field from what its address says. It needs no script on your page.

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

| Setting | Values | Without it |
| --- | --- | --- |
| `grid` | `square`, `orthogonal`, `hex`, `wrap` | `square` |
| `shape` | `rectangle`, `heart`, `star`, `hexagon` | `rectangle` |
| `material` | `wood`, `ivory`, `slate` | `ivory` |
| `width` | 100 to 2000 pixels | the frame's width |
| `lang` | `en`, `ja` | English |

See [embeds](../embeds.md) for every setting.
