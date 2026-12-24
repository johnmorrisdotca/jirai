---
title: TypeScript and Node
section: how-to
order: 15
description: Use the rules on a server, with types and no page.
---

The rules need no page. A server can play a move and check what a player sends.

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
