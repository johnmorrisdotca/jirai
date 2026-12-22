---
title: More examples / その他の使用例
section: how-to
order: 6
description: Recipes for generating, saving and displaying a field / 盤の生成、保存、表示の使用例
---

## Examples / 使用例

### Levels, outlines and huge fields / レベル・形・巨大な盤

Four levels step up in size and mine share, on every rule and outline; a shaped board keeps the level's share of mines over the cells it has left. `hugeSettings` is the same on a field of four times the area.

```ts
import { hugeSettings, levelSettings } from "@johnmorrisdotca/jirai";

console.log(levelSettings("hard"));
console.log(levelSettings("extra-hard", { grid: "hex", shape: "star" }));
console.log(hugeSettings("hard"));
```

```text
{ width: 30, height: 16, mines: 99 }
{ width: 40, height: 24, mines: 85 }
{ width: 32, height: 32, mines: 211 }
```

### Deal a field and check it / 盤を作って確かめる

`makeBoard` deals at a first cell; with `noGuess` it returns only a board its solver can finish. `measureBoard` grades it with the same deductions the hints use, so levels can be put in order.

```ts
import { DEFAULT_SETTINGS, isSolvable, makeBoard, measureBoard } from "@johnmorrisdotca/jirai";

const board = makeBoard({ ...DEFAULT_SETTINGS, noGuess: true, seed: 7 }, 40);
console.log(isSolvable(board), board.mines.filter(Boolean).length, "mines; dealt on attempt", board.attempt);
const grade = measureBoard(board);
console.log(`score ${grade.score}, depth ${grade.depth}, solvable ${grade.solvable}`);
```

```text
true 10 mines; dealt on attempt 0
score 27.2, depth 10, solvable true
```

### Who touches whom / どのマスが隣り合うか

The rule sets differ only in which cells a number counts. `neighbours` says, for any cell, which cells those are.

```ts
import { DEFAULT_SETTINGS, neighbours } from "@johnmorrisdotca/jirai";

for (const grid of ["square", "orthogonal", "hex", "wrap"] as const) {
  console.log(grid.padEnd(10), "cell 40:", neighbours({ ...DEFAULT_SETTINGS, grid }, 40).length, "neighbours; cell 0:", neighbours({ ...DEFAULT_SETTINGS, grid }, 0).length);
}
```

```text
square     cell 40: 8 neighbours; cell 0: 3 neighbours
orthogonal cell 40: 4 neighbours; cell 0: 2 neighbours
hex        cell 40: 6 neighbours; cell 0: 2 neighbours
wrap       cell 40: 8 neighbours; cell 0: 8 neighbours
```

### Keep a game and read it back / ゲームを保存して読み込む

A saved game is the settings and the moves, not an answer anybody could edit. Reading it replays every move under the rules, so a record that is not a game is `null`.

```ts
import { DEFAULT_SETTINGS, gameFromProgress, gameProgress, newGame, play } from "@johnmorrisdotca/jirai";

let game = newGame({ ...DEFAULT_SETTINGS, seed: 42 });
game = play(game, { kind: "reveal", cell: 40 });
const saved = gameProgress(game);
console.log(saved);
console.log(gameFromProgress(saved)?.status, gameFromProgress("not a game"), gameFromProgress(saved.slice(0, 60)));
```

```text
{"version":1,"settings":{"width":9,"height":9,"mines":10,"grid":"square","noGuess":true,"opening":"clear","seed":42},"moves":[{"kind":"reveal","cell":40}],"helped":false}
playing null null
```

### Today's field / 今日の盤

`dailySeed` is the same seed for everyone on a date (UTC), per rule set, so a site can offer a daily field with nothing stored.

```ts
import { dailySeed } from "@johnmorrisdotca/jirai";

console.log(dailySeed("2026-10-01"), dailySeed("2026-10-01", "hex"), dailySeed("2026-10-01") === dailySeed("2026-10-01"));
```

```text
1293497838 968579362 true
```

### Draw it yourself / 自分で描画する

`boardModel` is the board as row-major labelled cells with no DOM, for a page that draws its own. Each cell says where it is, what it reads aloud and what state it is in.

```ts
import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";
import { boardModel } from "@johnmorrisdotca/jirai/draw";

const game = play(newGame({ ...DEFAULT_SETTINGS, seed: 42 }), { kind: "reveal", cell: 40 });
const model = boardModel(game, {});
console.log(model.width, "by", model.height, "=", model.cells.length, "cells");
console.log(model.cells[40]);
```

```text
9 by 9 = 81 cells
{
  cell: 40,
  x: 4,
  y: 4,
  width: 1,
  height: 1,
  label: '5, 5: empty',
  text: '',
  kind: 'open',
  hint: false
}
```

### A player you steer from code / コードからプレイヤーを操作する

```ts no-run
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

const board = mountJirai(document.querySelector<HTMLElement>("#game")!, {
  settings: { ...DEFAULT_SETTINGS, grid: "wrap", seed: 7 },
  material: "slate",
  pieces: "flowers",
  language: "ja",
  onChange: () => localStorage.setItem("jirai", board.progress()),     // keep the game as it is played
  onFinish: (game) => console.log(game.status, game.helped),           // won or lost, and whether a hint was used
});
const kept = localStorage.getItem("jirai");
if (kept) board.load({ ...DEFAULT_SETTINGS, grid: "wrap", seed: 7 }, kept);   // play a kept game back
```

### A look of your own / 見た目を変える

The player is themed by custom properties, and `material` and `pieces` change how the cells and markers look, never the rules.

```css
jirai-board .jr-root[data-material] {   /* as specific as the material's own rule, so that it wins */
  --jr-cover: #cfd8dc;
  --jr-open: #eceff1;
  --jr-ink: #263238;
}
```

## Use it in your project / プロジェクトで使う

### A player from a script / スクリプトからプレイヤーを表示する

Mount a player into any element. The first reveal asks the module worker to deal the board, so serve the package over HTTP and allow same-origin module workers in your content security policy.

```ts no-run
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

const board = mountJirai(document.querySelector<HTMLElement>("#game")!, {
  settings: { ...DEFAULT_SETTINGS, grid: "orthogonal", seed: 7 },
  material: "wood",
  pieces: "stones",
  language: "en",
  onChange(game) { localStorage.setItem("jirai", board.progress()); },
  onFinish(game) { console.log(game.status, game.helped); },
  onError(error) { console.error(error); },
});
board.set({ material: "slate", language: "ja" });
board.restart();
board.destroy();
```

The handle also provides `game()`, `progress()`, `play(cell, mark?)`, `hint()`, and `load(settings, progress?)`. Set `controls: false` when your page supplies its own controls and status. Change options with `set`; call `destroy` when the host is removed.

### The React component / React コンポーネント

The optional React entry exports `JiraiBoard` from `@johnmorrisdotca/jirai/react`; React is an optional peer dependency. Its options are read when mounted. Use a new React `key` to start with a different settings object.
