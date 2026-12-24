---
title: React, Vue, Svelte and Angular
section: how-to
order: 14
description: Put a playable field in a React, Vue, Svelte or Angular component.
---

Each component makes the field when it is on the page and takes it away when it goes. React uses the package's own `JiraiBoard`.

## React

```tsx
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { JiraiBoard } from "@johnmorrisdotca/jirai/react";

export function Field() {
  return (
    <JiraiBoard
      settings={{ ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" }}
      material="wood"
      style={{ maxWidth: 480 }}
    />
  );
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Field } from "./field";

createRoot(document.getElementById("app")!).render(<Field />);
```

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

const box = ref<HTMLElement>();
let field: ReturnType<typeof mountJirai> | undefined;
onMounted(() => {
  field = mountJirai(box.value!, { settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" }, material: "wood" });
});
onBeforeUnmount(() => field?.destroy());
</script>

<template>
  <div ref="box" style="max-width: 480px"></div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Field from "./Field.vue";

createApp(Field).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
  import { mountJirai } from "@johnmorrisdotca/jirai/play";

  let box: HTMLElement;
  onMount(() => {
    const field = mountJirai(box, { settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" }, material: "wood" });
    return () => field.destroy();
  });
</script>

<div bind:this={box} style="max-width: 480px"></div>
```

```ts no-check
import { mount } from "svelte";
import Field from "./Field.svelte";

mount(Field, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

@Component({
  selector: "app-field",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class FieldComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private field?: ReturnType<typeof mountJirai>;
  constructor() {
    afterNextRender(() => {
      this.field = mountJirai(this.box.nativeElement, {
        settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" },
        material: "wood",
      });
    });
  }
  ngOnDestroy() {
    this.field?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { FieldComponent } from "./field.component";

void bootstrapApplication(FieldComponent, { providers: [provideZonelessChangeDetection()] });
```
