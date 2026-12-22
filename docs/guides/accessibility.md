---
title: Accessibility / アクセシビリティ
section: explanation
order: 6
description: Keyboard, touch and screen-reader play, reduced motion and current limits / キーボード、タッチ、読み上げでの操作、動きを減らす設定、現在の制限
---

## Accessibility / アクセシビリティ

- **Every cell is a button with a name.** A screen reader hears the cell's place and state ("5, 5: empty", "3, 2: flag", the number a clue shows), and the board is a labelled group, with `aria-busy` while a field is being dealt. `boardModel` gives the same label for a board you draw yourself.
  **各マスは名前のあるボタンです。** スクリーンリーダーがマスの位置と状態（「5, 5: 空き」「3, 2: 旗」や手がかりの数字）を読み上げます。盤はラベル付きのグループで、生成中は `aria-busy` が付きます。自分で盤を描くときも、`boardModel` から同じラベルを取得できます。
- **The status line is spoken.** What to do next, what a hint proved and how the game ended is a `role="status"` line, so a change is announced without moving focus. A hint says which cell is certain and why, so it teaches the deduction as well as giving the answer.
  **状況を読み上げます。** 次にできること、ヒントでわかったこと、ゲームの結果を `role="status"` の行に表示するので、フォーカスを移さなくても変化が伝わります。ヒントはどのマスについて確実にわかるかとその理由を示し、答えと一緒に推論のしかたも伝えます。
- **The keyboard plays the whole game.** The board has one tab stop and the arrow keys move between cells; Enter opens, F or Space marks, and an open number whose flags match clears its neighbours. The buttons (Start over, Open or Mark, Hint, Just the board) are native buttons.
  **キーボードだけで遊べます。** Tab キーで止まる位置は盤全体で1か所だけです。矢印キーでマスを移動します。Enter で開き、F または Space で印を付けます。開いた数字と周りの旗の数が合えば、周りのマスが開きます。「やり直す」「開く」または「印を付ける」「ヒント」「盤だけ」は標準のボタンです。
- **Touch and pointer.** Tap opens, a long press or right-click marks, and a Mark button switches a touch screen between opening and marking (`aria-pressed`), so nothing needs a long press. The buttons are at least 44 pixels high.
  **タッチとポインター。** タップで開き、長押しか右クリックで印を付けます。タッチ画面では「印を付ける」ボタンで「開く」と「印を付ける」を切り替えられる（`aria-pressed`）ので、長押しは必須ではありません。ボタンは高さ44ピクセル以上です。
- **A number is not told by colour alone.** The clue is a digit, in a colour per value for those who see it; flags, stones and flowers are different shapes, not different colours, and every cell state has its name in the label.
  **色だけに頼らず数字を伝えます。** 手がかりは数字で示し、画面を見る人には値ごとに違う色で表示します。旗、石、花は色ではなく形で見分けられ、どのマスもラベルに状態の名前が入ります。
- **Reduced motion.** The only transition, a cell's background, is on only for `prefers-reduced-motion: no-preference`.
  **動きを減らす設定。** 画面の変化に使うアニメーションはマスの背景だけで、`prefers-reduced-motion: no-preference` のときだけ有効になります。
- **Not yet.** The colour pairs of the three materials have not been measured against WCAG contrast ratios. A very wide field (30 and 40 columns) scrolls sideways inside its box on a narrow screen. The Japanese has not been read by a native reader (see [Languages](../../README.md#languages--言語)).
  **未確認・未対応の点。** 3種類の素材の色の組み合わせは、WCAG のコントラスト比に照らしてまだ測っていません。幅の広い盤（30列と40列）は、狭い画面では枠の中で横にスクロールします。日本語は母語話者による確認をまだ受けていません（[言語](../../README.md#languages--言語)を参照）。
