---
title: More examples / その他の使用例
section: how-to
order: 6
description: Recipes for generating, saving and displaying a field / 盤の生成、保存、表示の使用例
---

## Examples / 使用例

### Levels, outlines and huge fields / レベル・形・巨大な盤

Four levels step up in size and mine share, on every rule and outline; a shaped board keeps the level's share of mines over the cells it has left. `hugeSettings` is the same on a field of four times the area.

どのルールと形でも、4つのレベルが上がるにつれて盤が大きくなり、地雷の割合も増えます。形に合わせてマスを取り除いた盤では、残ったマスに対してレベルごとの地雷の割合を保ちます。`hugeSettings` は、面積が4倍の盤向けに、同じレベルの設定を返します。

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

`makeBoard` は最初に開くマスを指定して盤を作ります。`noGuess` を有効にすると、推論処理で解き切れる盤だけを返します。`measureBoard` はヒントと同じ推論を使って難しさを測るので、レベルを難しい順に並べられます。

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

ルールによる違いは、数字がどのマスを数えるかだけです。`neighbours` は、指定したマスの隣にあたるマスを返します。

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

ゲームの保存では、誰でも書き換えられる答えの代わりに、設定と手順を記録します。読み込むとルールに沿ってすべての手を再生し、ゲームとして成り立たない記録には `null` を返します。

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

`dailySeed` は、UTC の日付とルールが同じなら誰にでも同じシードを返します。サイト側で何も保存せずに日替わりの盤を提供できます。

```ts
import { dailySeed } from "@johnmorrisdotca/jirai";

console.log(dailySeed("2026-10-01"), dailySeed("2026-10-01", "hex"), dailySeed("2026-10-01") === dailySeed("2026-10-01"));
```

```text
1293497838 968579362 true
```

### Draw it yourself / 自分で描画する

`boardModel` is the board as row-major labelled cells with no DOM, for a page that draws its own. Each cell says where it is, what it reads aloud and what state it is in.

`boardModel` は、独自に描画するページ向けに、DOM を使わずラベル付きのマスを行順に並べて盤を表します。各マスには、位置、読み上げる内容、状態が入っています。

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

プレイヤーのテーマは CSS のカスタムプロパティで変えられます。`material` と `pieces` が変えるのはマスと印の見た目だけで、ルールは変わりません。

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

好きな要素にプレイヤーをマウントできます。最初にマスを開くとモジュールワーカーに盤の生成を頼むので、パッケージは HTTP で配信し、コンテンツセキュリティポリシーで同じオリジンのモジュールワーカーを許可してください。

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

戻り値のハンドルでは、`game()`、`progress()`、`play(cell, mark?)`、`hint()`、`load(settings, progress?)` も使えます。ページで独自の操作ボタンや状況表示を用意する場合は、`controls: false` にします。オプションは `set` で変え、表示先の要素を取り除くときは `destroy` を呼びます。

### The React component / React コンポーネント

The optional React entry exports `JiraiBoard` from `@johnmorrisdotca/jirai/react`; React is an optional peer dependency. Its options are read when mounted. Use a new React `key` to start with a different settings object.

任意で使える React 用エントリーポイント `@johnmorrisdotca/jirai/react` は、`JiraiBoard` をエクスポートします。React は任意のピア依存関係です。オプションはマウント時に読み込まれます。別の設定オブジェクトで始めるには、新しい React の `key` を指定します。

### Embed builder / 埋め込みビルダー

[Build a minefield](https://johnmorrisdotca.github.io/jirai/builder.html), preview it and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. The setup is kept in the URL; the embed reads no browser storage.

[盤を作り](https://johnmorrisdotca.github.io/jirai/builder.html)、プレビューを確認して、要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL のいずれかの形式でコードをコピーできます。設定は URL に入り、埋め込みはブラウザーの保存領域を読みません。

`<jirai-board cols="9" rows="9" daily="2026-10-09" size="medium" theme="auto">` uses a UTC daily seed. The same date, rules **and first opened cell** give the same field; the safe-opening rule still chooses the board after the first reveal. `size` is `small` (320px), `medium` (480px) or `large` (640px); `width` above 60 is a pixel width. Old `width="9" height="9"` cell dimensions remain supported. See [the embed guide](../embeds.md) for reflected properties, host options, events and validation.

`<jirai-board cols="9" rows="9" daily="2026-10-09" size="medium" theme="auto">` は UTC の日付を使うシードで盤を作ります。日付、ルール、**最初に開くマス**が同じなら、同じ盤になります。最初のマスを開いたあと、安全な開始位置のルールに沿って盤が決まります。`size` は `small`（320px）、`medium`（480px）、`large`（640px）から選べます。`width` が60を超えると、ピクセル単位の幅になります。マス数を指定する以前の `width="9" height="9"` も使えます。属性と連動するプロパティ、組み込み先の設定、イベント、入力の検証は [埋め込みガイド](../embeds.md) をご覧ください。
