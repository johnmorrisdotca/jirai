---
title: Field reference / 盤のリファレンス
section: explanation
order: 5
description: Level sizes, saved games, generation limits and performance / レベルごとの大きさ、ゲームの保存、生成の上限と性能
---

## Levels / レベル

| Level / レベル | Size / 大きさ | Mines / 地雷の数 | Mines per cell / 地雷の割合 | Old name / 以前の名前 |
| --- | --- | --- | --- | --- |
| `easy` | 9×9 | 10 | 12% | `beginner` |
| `medium` | 16×16 | 40 | 16% | `intermediate` |
| `hard` | 30×16 | 99 | 21% | `expert` |
| `extra-hard` | 40×24 | 240 | 25% | |

`levelNamed(name)` returns the level a name means (`extra-hard` may also be written `extra hard`, `extra_hard` or `extraHard`) or `null`. `levelSettings(level, { grid, shape })` returns `{ width, height, mines }`: a rectangle gets the numbers above, and a heart, star or hexagon outline keeps the level's width and height and its share of mines over the cells that are left. `PRESETS` holds the four levels, the three old names, and `wide` (21×9, 24) and `tall` (9×21, 24).

`levelNamed(name)` は名前に対応するレベルを返します（`extra-hard` は `extra hard`、`extra_hard`、`extraHard` とも書けます）。当てはまるレベルがなければ `null` を返します。`levelSettings(level, { grid, shape })` は `{ width, height, mines }` を返します。長方形には上の表の値を使い、ハート、星、六角形の輪郭ではそのレベルの幅と高さを保ち、残ったマスに対して地雷の割合を保ちます。`PRESETS` には4つのレベル、以前の3つの名前、`wide`（21×9、地雷24個）、`tall`（9×21、地雷24個）が入っています。

### Huge fields / 巨大な盤

`hugeSettings(level, { grid, shape, size })` is the same four levels on a field of four times the area of the medium one: 32×32 (1,024 squares), or 48×24 or 24×48 (1,152; `HUGE_SIZES` lists them) with the level's own share of the mines, so a 32×32 has 126 mines at `easy`, 160 at `medium`, 211 at `hard` and 256 at `extra-hard`, and a heart, star or hexagon outline keeps the share over the squares it has left. They are the same fields as any other: seeded, a safe opening, and every one proved to need no guess, on all four rule sets and all four outlines (`src/huge.test.ts`, and the winning of 32×32 fields at easy and extra-hard by the explained hints alone).

`hugeSettings(level, { grid, shape, size })` は、中級の盤の4倍の面積の盤でも、同じ4つのレベルを使えるようにします。サイズは32×32（1,024マス）、48×24、24×48（どちらも1,152マスで、一覧は `HUGE_SIZES` にあります）です。地雷は各レベルの割合に合わせるので、32×32 では `easy` が126個、`medium` が160個、`hard` が211個、`extra-hard` が256個です。ハート、星、六角形の輪郭でも、残ったマスに対してその割合を保ちます。ほかの盤と同じようにシードから生成し、最初は安全です。4種類すべてのルールと4種類すべての形で、どの盤も推測なしで解けることを確かめています（`src/huge.test.ts` で確認しています。32×32 の初級と超上級を理由付きのヒントだけでクリアするテストもあります）。

Measured on a Mac (20 cores, busy): dealing and proving a 32×32 takes a median of 3 ms at easy, 5 ms at medium, 11 ms at hard and 60 ms at extra-hard (the slowest of ten seeds 73 ms; 48×24 at extra-hard 54 ms median, 91 ms slowest); the orthogonal four-neighbour field, the hardest to finish, took 46 ms median and 87 ms slowest at 25%. The player deals in a worker, so the page is never held. A reveal or a flag on the 1,024-square board is answered in 4 ms of script on the desk and about 20 ms with the processor slowed fourfold, as a phone's is, and the next frame follows at once (36 ms with 2,400 squares, the most a field may have), so the board is plain buttons still and needs no canvas. The explained `hintFor` takes 8 ms on average and at most 43 ms late in a 32×32 extra-hard field (it was 51 and 400 before 0.4.0).

ほかの処理が動いている20コアの Mac で測定しました。32×32 の盤を生成し、解けることを確かめるまでの中央値は、初級で3 ms、中級で5 ms、上級で11 ms、超上級で60 ms でした（10個のシードのうち最も遅いもので73 ms。48×24 の超上級では中央値54 ms、最も遅いもので91 ms）。最も解き切りにくい四近傍の盤では、地雷25%で中央値46 ms、最も遅いもので87 ms でした。プレイヤーはワーカーで盤を作るため、ページの操作は止まりません。1,024マスの盤で開くか旗を立てたときにスクリプトが応答するまで、パソコンで4 ms、スマートフォン相当になるよう処理速度を4分の1にすると約20 ms かかり、その直後に次のフレームが表示されます（盤の上限である2,400マスでは36 ms）。そのため、盤は今も普通のボタンだけで作れて、canvas は要りません。32×32 の超上級の終盤で理由付きのヒントを出す `hintFor` は、平均8 ms、最大43 ms です（0.4.0 より前は平均51 ms、最大400 ms でした）。

```ts
import { DEFAULT_SETTINGS, hugeSettings, newGame } from "@johnmorrisdotca/jirai";

const game = newGame({ ...DEFAULT_SETTINGS, ...hugeSettings("hard"), seed: 7 }); // 32 × 32, 211 mines
```

```ts
import { DEFAULT_SETTINGS, levelSettings, newGame } from "@johnmorrisdotca/jirai";

const game = newGame({ ...DEFAULT_SETTINGS, ...levelSettings("extra-hard", { grid: "hex", shape: "star" }), grid: "hex", shape: "star", seed: 7 });
```

The levels step up a measured difficulty. `measureBoard(board)` solves a dealt board with the same deductions the hints use and reports its `density`, the share of cells proved by anything beyond one clue's count (`multiStep`), the longest chain of deductions (`depth`), the cells proved by each kind of reasoning, and a `score` (`100 × density + 100 × multiStep + depth ÷ 4`) that puts boards in order. It is not a prediction of how long a person takes. Mean score of 30 seeds, rectangles, opening in the middle:

レベルが上がるにつれて、測定した難しさも上がります。`measureBoard(board)` はヒントと同じ推論で生成済みの盤を解き、地雷の割合 `density`、一つの手がかりの数を読むだけでは確定できず、ほかの推論で確定したマスの割合 `multiStep`、最長の推論の連なり `depth`、推論の種類ごとに確定したマス、盤を難しさの順に並べるための `score`（`100 × density + 100 × multiStep + depth ÷ 4`）を返します。人が解くのにかかる時間を予測するものではありません。長方形の盤を中央から開いたときの、シード30個分の平均スコアは次のとおりです。

| Rule / ルール | easy / 初級 | medium / 中級 | hard / 上級 | extra-hard / 超上級 |
| --- | --- | --- | --- | --- |
| square (8 neighbours) | 26 | 41 | 63 | 85 |
| orthogonal (4) | 18 | 26 | 38 | 49 |
| hexagonal (6) | 21 | 31 | 49 | 65 |
| wraparound (8) | 25 | 41 | 67 | 96 |

Orthogonal clues carry less information, so its numbers are smaller at every level; each level is still at least a quarter harder than the one before it on every rule.

四近傍では手がかりから得られる情報が少ないため、どのレベルでもスコアは低めです。それでも、どのルールでも、レベルが一つ上がると難しさは少なくとも25%上がります。

## Engine and saved games / エンジンとゲームの保存

`newGame(settings)` returns an immutable ready game with no dealt mines. `play(game, move)` returns a new state; a move that cannot be made returns the original state. `visibleGame(game)` strips hidden mine locations. `hintFor(visibleGame)` reads only opened clues: flags are marks, never evidence. `makeBoard(settings, first, options?)` deals directly, and `isSolvable(board)` independently checks whether its deduction solver can finish. The solver runs the hint engine's deductions to a fixed point in one pass, and is tested to agree with `deduce` on every board.

`newGame(settings)` は、まだ地雷を置いていない開始前のゲームを、変更できないデータとして返します。`play(game, move)` は新しい状態を返します。打てない手なら元の状態を返します。`visibleGame(game)` は隠れた地雷の位置を取り除きます。`hintFor(visibleGame)` は開いたマスの手がかりだけを使い、旗は印として扱い、推論の根拠には使いません。`makeBoard(settings, first, options?)` は盤を直接作り、`isSolvable(board)` は推論処理で解き切れるかを別に確かめます。推論処理は、ヒントと同じ推論を新しいことがわからなくなるまで1回の実行で進め、どの盤でも `deduce` と結果が一致することをテストで確かめています。

`gameProgress(game)` saves the settings and move history, not an unchecked answer. `gameFromProgress(code)` replays and validates the moves, returning `null` for invalid data. The original square, hex and wraparound games use version 1 records. Orthogonal games use version 2 with `variant: "orthogonal"`; `decodeOrthogonalGame` accepts only those records. Keep this distinction when storing old games.

`gameProgress(game)` は未検証の答えではなく、設定と手順の履歴を保存します。`gameFromProgress(code)` は手順を再生して確かめ、不正なデータには `null` を返します。従来の正方形、六角形、端がつながる盤には、バージョン1の記録を使います。四近傍は `variant: "orthogonal"` を付けたバージョン2を使い、`decodeOrthogonalGame` はその記録だけを受け付けます。以前のゲームを保存するときも、この違いを保ってください。

The full engine entry is `@johnmorrisdotca/jirai`; four-neighbour helpers are in `@johnmorrisdotca/jirai/orthogonal`. Drawing is `@johnmorrisdotca/jirai/draw`, browser play is `/play`, and the custom element is `/element` or `/element/define`. The [API guide](../API.md) lists the entries and public calls.

エンジン全体のエントリーポイントは `@johnmorrisdotca/jirai` で、四近傍用の補助関数は `@johnmorrisdotca/jirai/orthogonal` にあります。描画は `@johnmorrisdotca/jirai/draw`、ブラウザー用プレイヤーは `/play`、カスタム要素は `/element` または `/element/define` です。[API ガイド](../API.md) にエントリーポイントと公開関数の一覧があります。

## Limits / 制限

**How a no-guess field is dealt.** First the generator draws up to 128 random layouts (`attempts`), exactly as 0.2 did, so every field those versions dealt is dealt again, unchanged, for the same seed. If none of them can be finished by deduction it takes the closest and repairs it: single mines are moved next to the place the solver stopped, a move is kept when it leaves the solver no worse off, and the search starts over from a new layout when it stalls. The work is counted in layouts tried (`repairs`, 12 per cell by default), never in time, so a seed always gives the same field. Every field returned is proved by the same deductions either way; `board.attempt` at or above `attempts` says the field was repaired. `makeBoard(settings, first, { attempts, repairs, repair, enumerate })` accepts 1–10,000 attempts, 0–1,000,000 repairs, `repair: false` for the 0.2 behaviour of giving up after the random layouts, and `enumerate` to switch the exact small-frontier check. Failure raises `GenerationError` rather than returning a guessing field.

**推測なしで解ける盤の作り方。** まず、0.2 とまったく同じように、最大128通りの配置を無作為に作ります（`attempts`）。そのため、当時のバージョンで作れた盤は、同じシードでそのまま再現できます。どの配置も推論だけでは解き切れなければ、一番解けそうなものを選んで手直しします。推論が止まった場所の近くに地雷を一つずつ動かし、推論で進める度合いが下がらなければ変更を残します。行き詰まったら、新しい配置から探索をやり直します。作業の上限は時間ではなく、試した配置の数（`repairs`、既定では1マスあたり12回）で決まるので、同じシードならいつも同じ盤が得られます。どちらの方法でも、返す盤は同じ推論で解けると確かめてあります。`board.attempt` が `attempts` 以上なら、手直しした盤です。`makeBoard(settings, first, { attempts, repairs, repair, enumerate })` では、`attempts` を1〜10,000、`repairs` を0〜1,000,000に設定できます。`repair: false` にすると、無作為の配置を試したところで打ち切る 0.2 の動きになります。`enumerate` では、開いたマスとの境目が小さい場合に配置をすべて調べる処理の有無を切り替えます。失敗すると、推測が必要な盤を返す代わりに `GenerationError` が発生します。

**Measured generation** (200 seeds for each rule, outline and level, with the opening on a random cell; Node 24 on one core of a shared laptop, so read the milliseconds as an order of magnitude). Every level on every combination dealt a verified field every time, except for the one case below. The slowest single deal in the whole run was 230 ms; the median at extra-hard, the largest and densest level, was 36 ms for a square rectangle (the slowest median), 25 ms orthogonal, 22 ms hexagonal and 3 ms wraparound; its 95th percentile was at most 55 ms. Before 0.3, orthogonal `expert` boards failed five times in six and square ones took over half a second.

**盤の生成時間の測定。** ルール、形、レベルの組み合わせごとに200個のシードを使い、最初に開くマスは無作為に選びました。共有のノートパソコンの1コアで Node 24 を動かして測ったので、ミリ秒の値はおおよその目安です。下に示す1つの例外を除き、どの組み合わせとレベルでも毎回、解けることを確かめた盤ができました。全試行で最も遅い1回は230 ms でした。盤が最も大きく地雷の割合も最も高い超上級では、中央値は正方形のマスを長方形に並べた盤で36 ms（最も遅い中央値）、四近傍で25 ms、六角形で22 ms、端がつながる盤で3 ms でした。超上級の95パーセンタイルは最大55 ms でした。0.3 より前は、四近傍の `expert` の盤は6回に5回失敗し、正方形の盤では0.5秒以上かかりました。

| Level / レベル | Median / 中央値 | 95th percentile / 95パーセンタイル | Slowest / 最長時間 |
| --- | --- | --- | --- |
| easy | 0.1–0.5 ms | 0.3–1.1 ms | 3.3 ms |
| medium | 0.2–1.7 ms | 0.4–3.1 ms | 3.6 ms |
| hard | 0.6–7.7 ms | 1.2–11.8 ms | 16.7 ms |
| extra-hard | 3–36 ms | 10–55 ms | 229 ms |

**What a field cannot do, and what is done about it.**

**盤の制約と、その扱い。**

- A cell with no neighbours under the rules (a tip of an orthogonal or hexagonal star) can never be told by a clue. `makeBoard` refuses an opening on one with `GenerationError` code `"opening"` (open another cell), and a field whose opening can reach only part of the outline makes the cut-off cells mines, since nobody has to find a mine to win. This is the only case in which an extra-hard deal fails: 2 of 340 cells on an orthogonal star, 1 on a hexagonal star, 0 on any other outline.
  ルール上、隣のマスがないマス（四近傍や六角形のマスでできた星型の盤の先端）は、手がかりからは状態がわかりません。そうしたマスを最初に開こうとすると、`makeBoard` はコード `"opening"` の `GenerationError` を発生させます（別のマスを開いてください）。最初に開いたマスから盤の一部にしかたどり着けない場合、離れたマスには地雷を置きます。勝つために地雷を見つける必要はないためです。超上級で盤を作れないのはこの場合だけです。四近傍の星型の盤では340マス中2マス、六角形のマスでできた星型の盤では1マスで、ほかの形では0マスです。
- Extra-hard is not narrowed for any rule or outline: all of them reach 25% reliably. A custom field much denser than that is still not promised; it raises `GenerationError` when the work budget runs out.
  超上級では、どのルールと形でも地雷の割合を下げず、安定して25%に達します。それよりずっと地雷の多いカスタム盤を作れるとは限りません。処理の上限に達すると `GenerationError` が発生します。
- The widest fields (30 and 40 columns) scroll sideways inside the board on a narrow screen, as hard always has.
  幅が最も広い盤（30列と40列）は、従来の上級と同じく、画面が狭いときは盤の枠の中で横にスクロールします。

For synchronous server use, consider running a deal in a worker; a browser deals extra-hard in the board's own worker without a pause.

サーバーで同期処理として使う場合は、盤の生成をワーカーで実行する方法を検討してください。ブラウザーでは、超上級の盤も専用のワーカーで作るため、操作が止まりません。
