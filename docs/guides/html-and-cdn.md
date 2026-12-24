---
title: Plain HTML and CDNs
section: how-to
order: 11
description: Put a field on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN defines the `<jirai-board>` element, and the tag draws a field you can play.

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

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the version line (`@0`).
- The demo's "Put it in your page" writes the tag for the board you choose.
