---
title: 標準の盤を埋め込んで操作する
section: how-to
order: 8
description: 標準の表示、イベント、属性、後始末を使います。
---

## 表示のハンドルを保つ

```ts no-run
import { mountJirai } from "@johnmorrisdotca/jirai/play";
const host=document.createElement("div");
document.body.append(host);
const board=mountJirai(host,{language:"ja",onChange:game=>console.log(game.status),onError:error=>console.log(error.message)});
board.set({material:"wood",pieces:"flowers"});
console.log(board.game().status,board.progress().length);
board.destroy();
```

`play`、`hint`、`restart`、`load`、`set`、`destroy`は標準の実装を使います。保存はページ側の役割です。信頼するページ側のコールバックは標準の状態を受け取り、フレームの公開メッセージは埋め込みの仕様に従います。originとsourceを確認してから使います。

## ビルダーでコードをコピーする

[埋め込みビルダー](https://johnmorrisdotca.github.io/jirai/builder.html?lang=ja)で盤を選びます。プレビューの横で、マスのつながり、形、表示の大きさ、幅を選びます。設定に誤りがあると、プレビューに直すところが表示されます。

**コード**の欄で、カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URL のいずれかを選びます。**コードをコピー**で、選んだタブの内容をコピーできます。**埋め込みページを開く**で、別のタブでその盤を遊べます。

**この盤へのリンクをコピー**で、盤の設定と選んだタブを含むビルダーへのリンクをコピーできます。**最初からやり直す**で、盤を初期設定に戻します。**ドキュメントを読む**で、表示中の言語のガイドを開きます。クレジットにはライセンスを載せています。

属性の別名、日付の扱い、イベントについては、[埋め込みガイド（英語）](../../embeds.md)をご覧ください。
