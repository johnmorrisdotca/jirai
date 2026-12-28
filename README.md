<p align="center"><a href="https://johnmorrisdotca.github.io/jirai/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/thumbnail.png" alt="Jirai: a hexagonal minesweeper field on a wooden board, opened from its middle, with its numbers showing." width="1200"></picture></a></p>

<h1 align="center">Jirai <sub>地雷</sub> — Minesweeper with no-guess boards</h1>

<p align="center"><strong>Every number is a clue.</strong><br>
Minesweeper across four-neighbour, eight-neighbour, hexagonal and wraparound grids. Choose a shape, lay a seeded field, and clear it with deductions you can trust.</p>

<p align="center" lang="ja"><strong>どの数字も手がかりです。</strong><br>
四近傍、八近傍、六角形、端がつながる盤で遊べるマインスイーパーです。形を選び、シードから盤を作り、確かな推論で解いていきます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/jirai/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/jirai/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jirai"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/jirai?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No runtime dependencies" src="https://img.shields.io/badge/runtime%20dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/jirai/docs/api/main/index.html"><img alt="7.8 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-7.8%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jirai#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/jirai/"><strong>Play Jirai →</strong></a> · <a href="https://johnmorrisdotca.github.io/jirai/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/jirai/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/jirai/api.html">API reference</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/jirai/"><strong>Jirai で遊ぶ →</strong></a> · <a href="https://johnmorrisdotca.github.io/jirai/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/jirai/docs/guides/getting-started.html">はじめに</a> · <a href="https://johnmorrisdotca.github.io/jirai/api.html">API リファレンス</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with the language chooser, the API reference link, five cloth patches and the Help switch, the Your field choices (board, shape, level, width, height, mines, no-guess, first opening, material, markers and seed), and the Hexagonal field on green felt: a nine by nine board of hexagons on a wooden tray with the opened cells showing blue and green number clues, the counters Mines left 10, Time 0:00 and Moves 1, and the Start over, Open, Hint and Just the board buttons" width="600">
</picture>
<br><em>The demo on a desk: a hexagonal field, opened at its middle.</em>
<br><em lang="ja">パソコンでのデモ画面です。六角形の盤の中央を開いています。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: an orthogonal nine by nine field with opened cells and number clues, the status line 数字を手がかりに、安全なマスをすべて開けましょう, the buttons やり直す, 開く, ヒント and 盤だけ, and the start of the rules under it" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em lang="ja">スマートフォンでの日本語の画面です。端末のライト・ダーク設定に合わせて表示します。</em>
</td>
</tr>
</table>

Jirai is a Minesweeper rules engine and player for TypeScript and JavaScript. The core is plain functions; drawing, browser controls, a custom element and an optional React wrapper are separate imports. The package has no runtime dependencies and needs Node 22 or a modern browser.

Jirai は TypeScript と JavaScript 向けのマインスイーパーのルールエンジンとプレイヤーです。中核はふつうの関数で、描画、ブラウザーでの操作、カスタム要素、任意の React ラッパーは別々に読み込みます。実行時の依存関係はなく、Node 22 または最近のブラウザーが必要です。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/jirai
```

```ts
import { DEFAULT_SETTINGS, hintFor, newGame, play, visibleGame } from "@johnmorrisdotca/jirai";

let game = newGame({ ...DEFAULT_SETTINGS, width: 9, height: 9, mines: 10, seed: 42 });
game = play(game, { kind: "reveal", cell: 40 }); // the first reveal deals the seeded board
const hint = hintFor(visibleGame(game));          // certain safe cells/mines from clues only
```

For a dedicated four-neighbour variant, its entry fixes the topology for you:

四近傍だけを使うなら、専用のエントリーポイントで近傍のルールが固定されます。

```ts
import { makeOrthogonalBoard, newOrthogonalGame } from "@johnmorrisdotca/jirai/orthogonal";

const settings = { width: 9, height: 9, mines: 10, noGuess: true, opening: "clear" as const, seed: 42 };
const game = newOrthogonalGame(settings);
const board = makeOrthogonalBoard(settings, 40); // counts only edge-sharing neighbours
```

## Who it is for / こんな方に

- **Puzzle and game sites** that want Minesweeper with boards a player can trust: seeded fields that deal the same everywhere, a safe opening, verified no-guess deals, and the words in English, Japanese and French.
  **パズルやゲームのサイト**で、安心して遊べるマインスイーパーを提供したい方に。同じシードからどこでも同じ盤を作れます。最初の一手は安全で、推測なしで解けることを確かめた盤も作れます。表示は英語、日本語、フランス語に対応しています。
- **Developers of other front ends** who want the rules, the dealer and the deduction solver as plain functions, with no DOM, and their own drawing on top.
  **独自の画面を作る開発者**に。ルール、盤の生成、推論で解く処理を、DOM を使わないふつうの関数として使えます。描画は自分で作れます。
- **Players and teachers** who want to learn why a cell is safe: the hints explain the deduction that proves it, and a level steps up a measured difficulty.
  **プレイヤーや教える方**に。そのマスがなぜ安全なのかを学べます。ヒントが理由を説明し、レベルが上がるごとに、数値で測った難しさも上がります。

## Features / 機能

- **Four rule sets:** square grids count eight neighbours, orthogonal grids count four, hex grids count six axial neighbours, and wraparound grids join opposite square edges.
  **4種類のルール。** 正方形の盤では隣の8マス、四近傍では上下左右の4マス、六角形の盤では軸座標で隣り合う6マスを数えます。端がつながる盤は正方形のマスでできていて、向かい合う端がつながります。
- **Board outlines:** rectangles, hearts, stars and hexagon outlines. Shaped boards have cut-outs; wraparound works with rectangles.
  **盤の形。** 長方形、ハート、星、六角形の輪郭から選べます。長方形以外の形では一部のマスが取り除かれます。端がつながるのは長方形の盤だけです。
- **A fair first move:** choose a safe first cell or a clear opening with all its neighbours safe.
  **安全な最初の一手。** 最初の1マスだけを安全にするか、周りのマスもすべて安全にするかを選べます。
- **Four levels:** easy (9×9, 10 mines), medium (16×16, 40), hard (30×16, 99) and extra-hard (40×24, 240), on every rule and outline. The old names `beginner`, `intermediate` and `expert` still work and mean easy, medium and hard.
  **4つのレベル。** どのルールと形でも、初級（9×9、地雷10個）、中級（16×16、地雷40個）、上級（30×16、地雷99個）、超上級（40×24、地雷240個）を選べます。以前の名前も使えます。`beginner` は初級、`intermediate` は中級、`expert` は上級です。
- **Verified no-guess deals:** optional deduction-only dealing accepts a board only when the solver proves every safe cell from the opening, even at extra-hard's 25% mines. It throws `GenerationError` when the bounded search cannot prove one.
  **推測なしで解けると確かめた盤。** この設定を選ぶと、超上級でマスの25%が地雷でも、最初に開いた場所から推論ですべての安全なマスがわかる盤だけを返します。探索の上限内にそのような盤を見つけられないと、`GenerationError` が発生します。
- **Fixed seeded fields:** after the opening, mines never move. A seed and settings reproduce the same deal.
  **シードで盤を再現。** 最初にマスを開いたあとは地雷が動きません。シードと設定から同じ盤を再現できます。
- **Familiar play:** reveal, flag, question-mark, chord, flood-open, explained hint, timer, undo by saved replay, and a just-the-board dialog.
  **おなじみの遊び方。** マスを開く、旗や疑問符を付ける、旗の数が合えば周囲を開く、空きマスから続けて開くといった操作ができます。理由付きのヒント、タイマー、保存した手順の再生で一手戻す機能、「盤だけ」のダイアログもあります。
- **Accessible controls:** keyboard navigation, pointer and touch, long press to mark, English, Japanese and French strings, and board labels read by assistive technology.
  **使いやすい操作。** キーボードでの移動、ポインターとタッチでの操作、長押しで印を付ける操作に対応しています。表示は英語、日本語、フランス語から選べ、盤のラベルは支援技術で読み上げられます。
- **Materials and markers:** ivory, wood or slate; flags, stones or flowers. Host CSS can replace the palette.
  **盤の素材と印。** 素材は象牙色、木、石板から、印は旗、石、花から選べます。組み込み先の CSS で配色を変えられます。

### What's in it / 画面で見る機能

Each picture is the real player, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/jirai/) with `pnpm screenshots:readme`, in light and dark. Every field is the same seed, opened at the same cell, so the pictures are the same each run.

どの画像も、このパッケージが描く実際のプレイヤーを [デモ](https://johnmorrisdotca.github.io/jirai/) で表示し、`pnpm screenshots:readme` でライト・ダークの両方を撮影したものです。どの盤もシードが同じで、同じマスを最初に開くため、撮影するたびに同じ画像になります。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/square-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/square-desk-light.webp" alt="A nine by nine square field on a wooden tray on a desk, opened at its middle cell, with blue, green and red number clues, the counters Mines left 10, Time 0:00 and Moves 1, and the Start over, Open, Hint and Just the board buttons" width="360">
</picture>
<br><em><strong>Square.</strong> A number counts the eight cells around it.</em>
<br><em lang="ja"><strong>正方形。</strong> 数字は周りの8マスを数えます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/orthogonal-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/orthogonal-desk-light.webp" alt="A nine by nine orthogonal field on a desk, opened at its middle cell: the opened patch is larger and the clues are fewer, the title Orthogonal field and the counters Mines left 10" width="360">
</picture>
<br><em><strong>Orthogonal.</strong> A number counts only the four cells that share an edge.</em>
<br><em lang="ja"><strong>四近傍。</strong> 数字は辺を共有する上下左右の4マスだけを数えます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hex-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hex-desk-light.webp" alt="A nine by nine hexagonal field on a desk: rows of hexagons offset along a slanting parallelogram, opened at its middle with blue and green clues, titled Hexagonal field" width="360">
</picture>
<br><em><strong>Hexagonal.</strong> A number counts the six cells around a hexagon.</em>
<br><em lang="ja"><strong>六角形。</strong> 数字は六角形の周りの6マスを数えます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/wraparound-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/wraparound-desk-light.webp" alt="A nine by nine wraparound field on a desk, opened at its middle, with clues along its edges that count cells on the opposite edge, titled Wraparound field" width="360">
</picture>
<br><em><strong>Wraparound.</strong> Opposite edges join, so a clue on an edge counts across it.</em>
<br><em lang="ja"><strong>端がつながる盤。</strong> 向かい合う端がつながるので、端の数字は反対側にある隣のマスも数えます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/heart-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/heart-desk-light.webp" alt="A heart-shaped sixteen by sixteen field on a desk, made of square cells with the cut-out corners missing, opened in its middle, with many number clues and the counters Mines left 27" width="360">
</picture>
<br><em><strong>A heart.</strong> Outlines cut cells out of the field: a heart, a star or a hexagon, with the level's share of mines.</em>
<br><em lang="ja"><strong>ハート。</strong> マスの一部を取り除いてハート、星、六角形の輪郭を作り、地雷の割合はレベルに合わせます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/star-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/star-desk-light.webp" alt="A star-shaped sixteen by sixteen orthogonal field on a desk, a five-pointed star of square cells with its points cut out of the rectangle, opened in its middle, with the counters Mines left 14" width="360">
</picture>
<br><em><strong>A star.</strong> Shaped boards work on every rule; here the four-neighbour rule.</em>
<br><em lang="ja"><strong>星。</strong> どのルールでも形を変えられます。ここでは四近傍のルールを使っています。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hint-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/hint-desk-light.webp" alt="A nine by nine square field on a desk after the Hint button: one cell is outlined in pale green, and the status line says This cell is safe. The neighbouring count settles it." width="360">
</picture>
<br><em><strong>The explained hint.</strong> The cell is outlined and the line says why it is certain.</em>
<br><em lang="ja"><strong>理由付きのヒント。</strong> 対象のマスが枠で囲まれ、なぜ確実にわかるのかがメッセージに表示されます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/slate-flowers-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jirai/main/docs/images/slate-flowers-phone-light.webp" alt="A nine by nine field on a phone in the slate material with flowers as markers: dark grey cells with white numbers, three flowers marking covered cells, the counters Mines left 8, Time 0:00 and Moves 3, the status line, the buttons Start over, Open, Hint and Just the board, and the line of help under them" width="240">
</picture>
<br><em><strong>On a phone.</strong> Slate with flowers; a tap opens, and a long press or the Open button marks.</em>
<br><em lang="ja"><strong>スマートフォンでの画面。</strong> 石板に花の印を合わせています。タップでマスを開き、長押しか「開く」ボタンで印を付けます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install minesweeper@npm:@johnmorrisdotca/jirai
```

```ts no-check
import { newGame } from "minesweeper";
console.log(newGame({width:3,height:3,mines:1,grid:"square",noGuess:false,opening:"safe",seed:42}).status);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/jirai
pnpm add @johnmorrisdotca/jirai
yarn add @johnmorrisdotca/jirai
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler loads the tag from a CDN (`@0` is the major version).

ES モジュール専用で、型定義が付いています。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでは、タグを CDN から読み込みます（`@0` はメジャーバージョンです）。

### The tag / カスタム要素

Use the custom element without a mount call:

マウント用の関数を呼ばずにカスタム要素を使えます。

```html
<script type="module">
  import "@johnmorrisdotca/jirai/element/define";
</script>
<jirai-board width="9" height="9" mines="10" seed="42"
  grid="orthogonal" no-guess="true"
  material="wood" pieces="stones" lang="ja"></jirai-board>
```

The tag reads `width`, `height`, `mines`, `seed`, `grid`, `shape`, `no-guess`, `material`, `pieces` and `lang`, and mounts again when one changes; the first opening is the default (`clear`), and `jirai-error` is the event it fires when a field cannot be dealt.

タグは `width`、`height`、`mines`、`seed`、`grid`、`shape`、`no-guess`、`material`、`pieces`、`lang` を読み取り、どれかが変わるとマウントし直します。最初に開く範囲は既定の `clear` です。盤を作れなかった場合は `jirai-error` イベントが発生します。

### In a framework / フレームワークで使う

Two ways: the `<jirai-board>` tag, which every framework can carry, and `JiraiBoard`, the React component. The player deals a board in a module worker, so the page must be served over HTTP.

どのフレームワークでも使える `<jirai-board>` タグと、React コンポーネントの `JiraiBoard` の2つの方法があります。プレイヤーはモジュールワーカーで盤を作るので、ページは HTTP で配信する必要があります。

#### React

```jsx
import { JiraiBoard } from "@johnmorrisdotca/jirai/react";

export function Game({ seed }) {
  // The options are read when it mounts: a new key starts it with different settings.
  return <JiraiBoard key={seed} settings={{ grid: "orthogonal", width: 9, height: 9, mines: 10, seed }} material="wood" onFinish={(game) => console.log(game.status)} />;
}
```

#### Vue

Vue needs to be told that `jirai-board` is a custom element, a compiler option.

Vue では、`jirai-board` がカスタム要素であることをコンパイラーの設定で指定します。

```vue
<script setup>
import "@johnmorrisdotca/jirai/element/define";
defineProps({ seed: Number });
</script>

<template>
  <jirai-board width="9" height="9" mines="10" :seed="seed" grid="hex" material="slate" pieces="flowers"></jirai-board>
</template>
```

```js no-check
// vite.config.js
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "jirai-board" } } })] };
```

#### Svelte

```svelte
<script>
  import "@johnmorrisdotca/jirai/element/define";
  export let seed = 42;
</script>

<jirai-board width="16" height="16" mines="40" {seed} grid="square" lang="ja"></jirai-board>
```

#### Angular

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/jirai/element/define";

@Component({
  selector: "app-game",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<jirai-board width="9" height="9" mines="10" seed="42" grid="orthogonal"></jirai-board>`,
})
export class GameComponent {}
```

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例もそれだけで完結しているので、コピーすればそのまま動きます。TypeScript の例は CI でビルド済みのパッケージを使って実行し（`pnpm test:readme`）、動くことを確かめています。掲載した出力は実行時に表示されるものです。

### A game on a page with no script of your own / 自分でスクリプトを書かずにページで遊ぶ

Save this as a file, serve it over HTTP (the player deals in a module worker, which a `file:` page cannot load) and open it: a hexagonal field, dealt from a seed that is proved to need no guess.

ファイルとして保存し、HTTP で配信してから開いてください。プレイヤーはモジュールワーカーで盤を作るため、`file:` で開いたページでは読み込めません。シードから六角形の盤を作り、推測なしで解けることを確かめています。

```html
<!doctype html>
<meta charset="utf-8">
<title>Jirai</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jirai@0/dist/element-define.js"></script>
<jirai-board width="12" height="12" mines="22" seed="2026" grid="hex" material="wood" pieces="flowers"></jirai-board>
```

### The first move deals the board / 最初の一手で盤が決まる

`newGame` makes a ready game with no mines in it. The first reveal deals the seeded field, with that cell and, by default, its neighbours safe, so nobody loses on the first move.

`newGame` は、まだ地雷を置いていない開始前のゲームを作ります。最初にマスを開くと、シードから盤が作られます。最初のマスは安全で、既定では周りのマスも安全なので、最初の一手で負けることはありません。

```ts
import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";

let game = newGame({ ...DEFAULT_SETTINGS, width: 9, height: 9, mines: 10, seed: 42 });
console.log(game.status, game.board);                           // ready, nothing dealt yet
game = play(game, { kind: "reveal", cell: 40 });
console.log(game.status, "dealt around cell", game.board!.first, "with", game.board!.mines.filter(Boolean).length, "mines");
console.log(play(game, { kind: "reveal", cell: 999 }) === game);   // a move that cannot be made returns the same game
```

```text
ready null
playing dealt around cell 40 with 10 mines
true
```

### A hint that proves its answer / 理由がわかるヒント

`hintFor` reads only what is opened, never the hidden mines, and says which cells are certain, and from which clue. Flags are marks and never evidence.

`hintFor` は開いたマスだけを読み、どのマスについて確実にわかるか、どの数字が手がかりかを示します。隠れた地雷は参照せず、旗は印として扱い、推論の根拠には使いません。

```ts
import { DEFAULT_SETTINGS, hintFor, newGame, play, visibleGame } from "@johnmorrisdotca/jirai";

let game = newGame({ ...DEFAULT_SETTINGS, seed: 42 });
game = play(game, { kind: "reveal", cell: 40 });
const hint = hintFor(visibleGame(game))!;
console.log(hint);
```

```text
{
  safe: [ 5 ],
  mines: [],
  reason: 'count',
  sources: [ 6 ],
  contradiction: false
}
```

### Solve a field with nothing but hints / ヒントだけで盤を解く

A no-guess field can be finished by deduction alone, so a bot needs no luck: ask for a hint, open what is safe, flag what is a mine, and repeat. A medium field and a hex star at the hard level are both cleared.

推測なしで解ける盤なら、プログラムも運に頼らずに解けます。ヒントを求め、安全なマスを開き、地雷のマスに旗を付ける手順を繰り返します。中級の盤も、六角形のマスでできた上級の星型の盤もクリアできます。

```ts
import { DEFAULT_SETTINGS, gameProgress, hintFor, levelSettings, newGame, play, visibleGame } from "@johnmorrisdotca/jirai";

for (const [label, extra] of [["square", {}], ["hex star", { grid: "hex", shape: "star" }]] as const) {
  const level = label === "square" ? "medium" : "hard";
  const settings = { ...DEFAULT_SETTINGS, ...extra, ...levelSettings(level, extra), seed: 3, noGuess: true };
  let game = play(newGame(settings), { kind: "reveal", cell: Math.floor(settings.height / 2) * settings.width + Math.floor(settings.width / 2) });
  let hints = 0;
  while (game.status === "playing") {
    const hint = hintFor(visibleGame(game));
    if (hint === null || (hint.safe.length === 0 && hint.mines.length === 0)) break;
    hints += 1;
    for (const cell of hint.safe) game = play(game, { kind: "reveal", cell });
    for (const cell of hint.mines) if (game.marks[cell] !== "flag") game = play(game, { kind: "mark", cell });
  }
  console.log(label, game.status, `after ${hints} hints and ${game.moves.length} moves; saved in ${gameProgress(game).length} characters`);
}
```

```text
square won after 51 hints and 77 moves; saved in 2334 characters
hex star won after 34 hints and 50 moves; saved in 1601 characters
```

## Rules and settings / ルールと設定

| Setting / 設定 | Values and limits / 値と上限 |
| --- | --- |
| `grid` | `square` (eight neighbours), `orthogonal` (four), `hex` (six), or `wrap` (eight; opposite edges join).<br>`square`（隣は8マス）、`orthogonal`（4マス）、`hex`（6マス）、`wrap`（8マスで向かい合う端がつながります）のいずれかです。 |
| `shape` | `rectangle`, `heart`, `star` or `hexagon`; non-rectangles require at least 9 rows and columns. Wraparound requires `rectangle`.<br>`rectangle`、`heart`、`star`、`hexagon` のいずれかです。長方形以外は縦横9マス以上が必要です。端がつながる盤には `rectangle` を指定します。 |
| `width`, `height` | 3–60 each, with at most 2,400 total cells.<br>縦横それぞれ3〜60マス、全体で最大2,400マスです。 |
| `mines` | At least one, fewer than active cells, and low enough to leave the selected opening.<br>1個以上、有効なマスの数より少なく、選んだ範囲を安全に開ける数にします。 |
| `noGuess` | If true, reject any deal the bounded deduction solver cannot finish from the opening. This proves the deal under this solver’s deductions, not a unique solution to every custom board.<br>有効にすると、最初に開いた場所から、上限を設けた推論処理で解き切れる盤だけを採用します。確かめているのは、この処理の推論でその盤を解けることです。どんなカスタム盤にも答えが一つだけあると証明するわけではありません。 |
| `opening` | `safe` protects the first cell; `clear` also protects its neighbours.<br>`safe` では最初のマスが、`clear` では周りのマスも安全です。 |
| `seed` | Integer from 0 through 4,294,967,295. A seed is interpreted together with all other settings and the first cell.<br>0から4,294,967,295までの整数です。シードはほかのすべての設定と最初に開くマスと合わせて使います。 |
| `material`, `pieces`, `language` | `ivory`, `wood`, `slate`; `flags`, `stones`, `flowers`; `en`, `ja`, `fr`. |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/jirai/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/jirai/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/jirai/docs/) には英語と日本語のガイド、ブラウザー内検索、動作を確認した使用例があります。[API 目次](https://johnmorrisdotca.github.io/jirai/api.html) では各エクスポートへのアンカーを引き続き使えます。

Every export of every entry point is in the [API reference](https://johnmorrisdotca.github.io/jirai/api.html), made from the source when the demo is built, and the [API guide](docs/API.md) lists the entries and public calls in prose.

[API リファレンス](https://johnmorrisdotca.github.io/jirai/api.html) はデモのビルド時にソースから作られ、すべてのエントリーポイントのエクスポートを収録しています。[API ガイド](docs/API.md) ではエントリーポイントと公開関数を文章で説明しています。

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Play a first move and choose an import.<br>最初の一手を打ち、エントリーポイントを選びます。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | Generate, save and display a field.<br>盤を生成し、保存して、表示します。 |
| [Field reference / 盤のリファレンス](docs/guides/field-reference.md) | Read about levels, saved games and generation limits.<br>レベル、ゲームの保存、生成の上限を確認します。 |
| [Grids and levels / 近傍とレベル](docs/guides/grids-and-levels.md) | Choose a grid, shape and level.<br>近傍、形、レベルを選びます。 |
| [Visible hints / 見える情報からのヒント](docs/guides/visible-hints.md) | Find safe cells from visible clues.<br>見えている手がかりから安全なマスを見つけます。 |
| [Bounded generation / 上限のある生成](docs/guides/bounded-generation.md) | Verify a no-guess deal and handle generation errors.<br>推測なしで解ける盤を確かめ、生成エラーを扱います。 |
| [Daily fields / 日替わりの盤](docs/guides/daily-fields.md) | Share a field using a UTC date.<br>UTC の日付を使って盤を共有します。 |
| [Save and variants / 保存と形式](docs/guides/save-and-variants.md) | Validate and replay moves across save formats.<br>保存形式に合わせて手順を検証し、再生します。 |
| [Embed and mount / 埋め込みと表示](docs/guides/embed-and-mount.md) | Mount a player, handle events and remove it.<br>プレイヤーを表示し、イベントを扱い、取り除きます。 |
| [Models and React / 表示モデルと React](docs/guides/models-and-react.md) | Read the drawing model or mount a React player.<br>描画モデルを読み取るか、React でプレイヤーを表示します。 |
| [Architecture / 仕組み](docs/guides/architecture.md) | Trace generation, clues and browser play through the source.<br>盤の生成、手がかり、ブラウザーでの操作をソースでたどります。 |
| [Plain HTML and CDNs / 素の HTML と CDN](docs/guides/html-and-cdn.md) | One script tag from jsDelivr or unpkg, and a field.<br>jsDelivr か unpkg のスクリプト1つで、盤を置きます。 |
| [In an iframe / iframe で埋め込む](docs/guides/embed-in-an-iframe.md) | A playable field in another site, with its address settings.<br>ほかのサイトに遊べる盤を置きます。URL の指定も説明します。 |
| [Vite and webpack / Vite と webpack](docs/guides/bundlers.md) | A field in a bundled project.<br>バンドラーを使うプロジェクトで盤を置きます。 |
| [React, Vue, Svelte and Angular / React・Vue・Svelte・Angular](docs/guides/frameworks.md) | A component for each, tested as shown.<br>それぞれのコンポーネントの書き方です。掲載どおりのコードをテストしています。 |
| [TypeScript and Node / TypeScript と Node](docs/guides/typescript-and-node.md) | Types, and the rules on a server.<br>型の使い方と、サーバーでのルール判定を説明します。 |
| [Accessibility / アクセシビリティ](docs/guides/accessibility.md) | Play with a keyboard, touch or a screen reader.<br>キーボード、タッチ、スクリーンリーダーで遊びます。 |
| [Troubleshooting / 困ったとき](docs/guides/troubleshooting.md) | Check errors, invalid cells and missing hints.<br>エラー、無効なマス、ヒントがない場合を確認します。 |
| [Upgrading / アップグレード](docs/guides/upgrading.md) | Keep existing integrations compatible when upgrading.<br>アップグレード時に既存の組み込みとの互換性を保ちます。 |

### Entry points / エントリーポイント

| Import / インポート | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/jirai` | The rules engine, grid and shape utilities, levels, the dealer and solver, hints and saved progress<br>ルールエンジン、近傍と形の補助関数、レベル、盤の生成と推論、ヒント、進み具合の保存です。 |
| `@johnmorrisdotca/jirai/orthogonal` | The explicit four-neighbour game, board, hint and version-2 save helpers<br>四近傍専用のゲーム、盤、ヒント、バージョン2で保存するための補助関数です。 |
| `@johnmorrisdotca/jirai/draw` | `boardModel`, `JIRAI_STYLE` and the drawing model types<br>`boardModel`、`JIRAI_STYLE`、描画モデルの型です。 |
| `@johnmorrisdotca/jirai/play` | `mountJirai` and the player's types and options<br>`mountJirai` とプレイヤーの型、オプションです。 |
| `@johnmorrisdotca/jirai/element` | `JiraiElement` and `defineJirai`, which registers nothing until called<br>`JiraiElement` と、呼び出すまで要素を登録しない `defineJirai` です。 |
| `@johnmorrisdotca/jirai/element/define` | Defines `<jirai-board>` by being imported<br>インポートすると `<jirai-board>` を定義します。 |
| `@johnmorrisdotca/jirai/react` | The optional `JiraiBoard` component; React is an optional peer<br>任意で使える `JiraiBoard` コンポーネントです。React は任意のピア依存関係です。 |

### The calls to learn first / 最初に覚える関数

| Call / 呼び出し | What it does / 役割 |
| --- | --- |
| `newGame(settings)` and `play(game, move)` | A ready game, and the game after a move; a move that cannot be made returns the same game<br>開始前のゲームと、一手打ったあとのゲームを返します。打てない手なら元のゲームを返します。 |
| `visibleGame(game)` and `hintFor(visible)` | What a player can see, and the cells that are certain from it<br>プレイヤーに見える情報と、そこから安全か地雷かを確定できるマスを返します。 |
| `makeBoard(settings, first, options)` and `isSolvable(board)` | A seeded field dealt at a first cell, and whether deduction can finish it<br>シードと最初に開くマスから作った盤と、その盤を推論だけで解けるかどうかを返します。 |
| `levelSettings(level, options)` and `hugeSettings(level, options)` | The size and mines of a level, on any rule and outline<br>どのルールと形でも、レベルに合った大きさと地雷の数を返します。 |
| `gameProgress(game)` and `gameFromProgress(text)` | A game as text, and back; `null` for a record that is not a game<br>ゲームを文字列に変換し、文字列からゲームに戻します。ゲームとして読み込めない記録には `null` を返します。 |
| `boardModel(game, options)` | The board as labelled cells, for a page that draws its own<br>独自に描画するページ向けに、ラベル付きのマスとして盤を返します。 |
| `mountJirai(element, options)` | The player<br>プレイヤーです。 |

## Theming / テーマ

`boardModel(game, options)` returns row-major labelled cells without touching the DOM. The draw entry exports `JIRAI_STYLE` and the board model. The player uses the same theme variables as its SVG and HTML controls; set `material`, `pieces`, and `language` on mount or override the CSS custom properties in your host.

`boardModel(game, options)` は DOM に触れず、ラベル付きのマスを行順に返します。描画用のエントリーポイントは `JIRAI_STYLE` と盤の表示モデルをエクスポートします。プレイヤーは SVG と HTML の操作部分で同じテーマ変数を使います。マウント時に `material`、`pieces`、`language` を指定するか、組み込み先の CSS でカスタムプロパティを上書きできます。

Materials are `ivory`, `wood` and `slate`. Marker sets are `flags`, `stones` and `flowers`. They change appearance only; the engine still stores covered, flag, question or open states.

素材は `ivory`、`wood`、`slate` です。印は `flags`、`stones`、`flowers` です。変わるのは見た目だけで、エンジンが保存するのは、どちらの場合も未開封、旗、疑問符、開いたマスという状態です。

| Property / プロパティ | What it colours / 色が変わる部分 | Ivory / 象牙色 | Wood / 木 | Slate / 石板 |
| --- | --- | --- | --- | --- |
| `--jr-ground` | the tray round the board<br>盤を囲むトレー | `#a98954` | `#ae804a` | `#252e32` |
| `--jr-cover` | a covered cell<br>未開封のマス | `#fbf8f1` | `#e0bb7e` | `#455359` |
| `--jr-open` | an opened cell<br>開いたマス | `#efe8d8` | `#c69d63` | `#303c41` |
| `--jr-line` | the lines between cells<br>マスの境界線 | `#cfc6b2` | `#936e40` | `#62747a` |
| `--jr-ink` | the digits and marks<br>数字と印 | `#1f2320` | `#352c20` | `#f3f0e5` |
| `--jr-accent` | the cell a hint outlines<br>ヒントで囲むマス | `#2f7a4f` | `#2f7a4f` | `#b7d298` |

They are set on `.jr-root`, and the material sets them again with `.jr-root[data-material=…]`, so a host rule must be as specific (`.jr-root[data-material]`) to win. The buttons take `--jr-ui-ink`, `--jr-ui-line` and `--jr-ui-surface`, which follow the page's `--ink`, `--rule` and `--surface` when it has them, as the family's demos do.

これらは `.jr-root` で設定され、素材ごとに `.jr-root[data-material=…]` で設定し直されます。組み込み先で上書きするには、同じ詳細度のセレクター（`.jr-root[data-material]`）が必要です。ボタンは `--jr-ui-ink`、`--jr-ui-line`、`--jr-ui-surface` を使います。関連パッケージのデモのように、ページに `--ink`、`--rule`、`--surface` があれば、その値に従います。

## Limits / 制限

The board is capped at 60 cells per side and 2,400 cells overall. Shapes need at least 9×9; wraparound is rectangular.

盤は1辺につき60マス、全体で2,400マスまでです。長方形以外は少なくとも9×9マスが必要で、端がつながる盤は長方形だけです。

[Field reference](docs/guides/field-reference.md) covers generation, its work limits and measured performance.

盤の生成、処理の上限、測定した性能については、[盤のリファレンス](docs/guides/field-reference.md)をご覧ください。

## Accessibility / アクセシビリティ

The [accessibility guide](docs/guides/accessibility.md) covers keyboard, touch and screen-reader play, reduced motion, and current limits.

キーボード、タッチ、スクリーンリーダーでの遊び方や、動きを減らす設定、現在の制限については、[アクセシビリティのガイド](docs/guides/accessibility.md)をご覧ください。

## Browser support / ブラウザー対応

The browser player uses ES modules, SVG, custom elements, dialogs and module workers. Serve built files over HTTP; `file:` pages cannot load its worker. The engine and drawing functions do not need DOM globals. Development and tests require Node 22 or later.

ブラウザー用プレイヤーは ES モジュール、SVG、カスタム要素、ダイアログ、モジュールワーカーを使います。ビルドしたファイルは HTTP で配信してください。`file:` で開いたページはワーカーを読み込めません。エンジンと描画関数は DOM のグローバル変数に依存しません。開発とテストには Node 22 以降が必要です。

## Languages / 言語

The player's words are English, Japanese and French, chosen with the `language` option or the `lang` attribute (any `ja-*` or `fr-*` tag): the buttons, the status lines, the hints and the labels read by assistive technology. Every string is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md), made and held by a test. Corrections to the Japanese and French are welcome as issues. The demo page switches between English and Japanese; its builder and embed page also offer French.

プレイヤーのボタン、状況を伝えるメッセージ、ヒント、支援技術が読み上げるラベルは、`language` オプションか `lang` 属性で英語、日本語、フランス語を選べます（どの `ja-*`、`fr-*` タグも使えます）。すべての文言は [docs/strings-ja.md](./docs/strings-ja.md) と [docs/strings-fr.md](./docs/strings-fr.md) に英語と並べて載せています。この一覧はテストで生成し、内容を確かめています。日本語やフランス語の修正は Issue でお知らせください。デモページは英語と日本語を切り替えられ、ビルダーと埋め込み用のページではフランス語も選べます。

## Roadmap / 今後の予定

The engine, the dealer, the hints and the player are in. Nothing else is promised for a date; ideas are welcome in the [issues](https://github.com/johnmorrisdotca/jirai/issues).

エンジン、盤の生成、ヒント、プレイヤーはそろっています。ほかの機能の公開時期は決まっていません。アイデアは [Issue](https://github.com/johnmorrisdotca/jirai/issues) でお聞かせください。

## Architecture / 仕組み

The rules, bounded generation, deductions and browser adapters are explained in the [architecture guide](docs/guides/architecture.md), with the complete original source tree preserved there.

ルール、上限のある生成、推論、ブラウザー用のアダプターは、[仕組みのガイド](docs/guides/architecture.md) で説明しています。ソースツリー全体もそのガイドに載せています。

<a name="the-name"></a>

## The name / 名前について

*Jirai* (地雷) is Japanese for a land mine, read じらい, said in three beats, *ji-ra-i*. It is made of 地 (*ji*,
ground) and 雷 (*rai*, thunder): a mine is thunder buried in the ground. Every number on the board is a clue to
where it lies. ([Wiktionary: 地雷](https://en.wiktionary.org/wiki/地雷).)

*Jirai*（地雷）は英語の land mine に当たる日本語です。「じらい」と読み、「じ・ら・い」の3拍です。「地」は地面、「雷」はかみなりを表し、地雷は地面に埋まったかみなりです。盤の数字はどれも、地雷の場所を知る手がかりです。（[Wiktionary の「地雷」](https://en.wiktionary.org/wiki/地雷)）

## Where it comes from, and where it is used / 由来と利用先

Minesweeper's rules are common property. Everything here, the rules, the dealer, the solver, the hints, the pictures and the words, is written for the package, and no third-party puzzle boards or artwork are included.

マインスイーパーのルールは誰でも使えます。ここで使っているルールの実装、盤の生成、推論、ヒント、画像、文言は、すべてこのパッケージのために作ったものです。第三者のパズル盤やイラストは含まれていません。

### Used by / 利用しているプロジェクト

Using Jirai in something? Open an *Add my project* issue and we will add you.

Jirai を使っているプロジェクトがあれば、*Add my project* の Issue を作ってください。ここに追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Jirai is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Jirai は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Jirai.** All the demos share one header and footer and link to each other.

**このパッケージは Jirai です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check          # Biome, build, strict types, coverage, presentation and the packed package
pnpm test --coverage  # Vitest with V8 coverage floors
pnpm format         # format and apply safe Biome fixes
pnpm test:package   # build and import the actual npm tarball
pnpm docs:check       # typecheck and run API and guide examples
pnpm docs:site        # build the documentation and its local search
TEST_PORT=8626 pnpm test:demo  # Playwright flows, screenshots and axe checks
pnpm site           # build the standalone page into site/
PORT=8625 node scripts/serve.mjs  # preview the built site
pnpm test:readme    # run every example in this README against the built package
pnpm test:usage     # every way of using the package, built and opened
pnpm screenshots:readme  # take the README's pictures from the built demo, in light and dark
```

Check each port with `lsof -iTCP:<port> -sTCP:LISTEN` before using it. The standalone game is `site/index.html`. Playwright compares desktop and phone screenshots in the pinned Linux Chromium image used by CI. See [CONTRIBUTING.md](CONTRIBUTING.md) before changing the engine or player.

ポートを使う前に、`lsof -iTCP:<port> -sTCP:LISTEN` で使用中かどうかを確認してください。単体で動くゲームは `site/index.html` です。`pnpm test:demo` では、CI でバージョンを固定した Linux Chromium イメージを使い、パソコンとスマートフォンのスクリーンショットを比較します。エンジンやプレイヤーを変更する前に [CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

## Contributing / 貢献

Bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/jirai/issues). See [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md) and the [Security policy](SECURITY.md).

[Issue](https://github.com/johnmorrisdotca/jirai/issues) での不具合報告や、プルリクエストを歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md)、[行動規範](CODE_OF_CONDUCT.md)、[セキュリティポリシー](SECURITY.md) をご覧ください。

## Changes / 変更履歴

Every release is written up in [CHANGELOG.md](./CHANGELOG.md). The latest release, 0.6.1, stops buttons, tabs and other controls being selected as text when they are pressed or dragged.

各リリースの内容は [CHANGELOG.md](./CHANGELOG.md) にまとめています。最新の 0.6.1 では、ボタンやタブなどを押したりドラッグしたりしても、文字が選択されないようにしました。

## Licence / ライセンス

[MIT](LICENSE) © John Morris. No third-party puzzle boards or artwork are included.

ライセンスは [MIT](LICENSE) です（© John Morris）。第三者のパズル盤やイラストは含まれていません。
