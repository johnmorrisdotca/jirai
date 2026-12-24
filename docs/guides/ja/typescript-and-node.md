---
title: TypeScript と Node
section: how-to
order: 15
description: ページのないサーバーで、型つきでルールを使います。
---

ルールの部分はページがなくても使えます。サーバーで手を進めて、プレイヤーから送られた手を確認できます。

## TypeScript

```ts no-check
import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";

const game = play(newGame(DEFAULT_SETTINGS), { kind: "reveal", cell: 40 });
console.log(game.status);

// @ts-expect-error a cell is a number, not words
const wrong: number = "40";
console.log(typeof wrong);
```

## Node

```js no-check
// A server plays a move by the rules. No DOM, no browser globals.
import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";

const game = play(newGame(DEFAULT_SETTINGS), { kind: "reveal", cell: 40 });
console.log(game.status);
```
