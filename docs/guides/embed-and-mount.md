---
title: Embed and control a native board
section: how-to
order: 8
description: Use native mounts, events, reflected settings and cleanup.
---

## Keep the mount handle

```ts no-run
import { mountJirai } from "@johnmorrisdotca/jirai/play";
const host=document.createElement("div");
document.body.append(host);
const board=mountJirai(host,{language:"ja",onChange:game=>console.log(game.status),onError:error=>console.log(error.message)});
board.set({material:"wood",pieces:"flowers"});
console.log(board.game().status,board.progress().length);
board.destroy();
```

`play`, `hint`, `restart`, `load`, `set` and `destroy` use the native implementation. Host code owns persistence. Trusted host callbacks receive native game data, while the frame’s public messages follow the narrower embed contract. Validate message origin/source before using it.

## Copy code from the builder

Choose a field in the [embed builder](https://johnmorrisdotca.github.io/jirai/builder.html?lang=en). Set the grid, shape, display size and width beside the preview. If the settings are invalid, the preview shows what to fix.

Under **The code**, choose Custom element, iframe, ES module, React 19, Vue, Svelte, Angular, Plain HTML or iframe URL. **Copy code** copies the text in the selected tab. **Open the embed page** lets you play the field in a separate tab.

**Copy a link to this field** saves your settings and the selected tab in a link back to the builder. **Start again** resets the field. **Read the docs** opens the guides in the current language. The credit line gives the licence.

Read the [complete embed guide](../embeds.md) for reflected aliases, day behavior and events.
