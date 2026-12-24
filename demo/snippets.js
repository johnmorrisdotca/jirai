// The code of "Put it in your page", one text for each way a page is made. The files in examples/ hold the same
// text at the usual choices.
const PACKAGE = "@johnmorrisdotca/jirai";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jirai@0/dist/";
const SITE = "https://johnmorrisdotca.github.io/jirai/";

/** The choices a reader starts from. */
export const USUAL = { grid: "square", shape: "rectangle", material: "wood", size: 480, lang: "en" };

/** The height a frame of this width needs: the board, its status line and buttons, and the credit under them. */
export const frameHeight = (size) => Math.round(size) + 260;

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress({ grid, shape, material, size, lang }, base = SITE) {
  return `${base}embed/?grid=${grid}&shape=${shape}&material=${material}&width=${size}&lang=${lang}`;
}

const boxStyle = (size) => `max-width: ${size}px`;

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { grid, shape, material, size } = choice;
  const settings = `{ ...DEFAULT_SETTINGS, grid: "${grid}", shape: "${shape}" }`;
  const options = `{ settings: ${settings}, material: "${material}" }`;
  const imported = `import { DEFAULT_SETTINGS } from "${PACKAGE}";\nimport { mountJirai } from "${PACKAGE}/play";`;
  const div = `<div id="field" style="${boxStyle(size)}"></div>`;

  if (kind === "html")
    return `<script type="module" src="${CDN}element-define.js"></script>\n<jirai-board grid="${grid}" shape="${shape}" material="${material}" width="${size}"></jirai-board>`;
  if (kind === "module")
    return `${imported}\n\n// ${div}\nmountJirai(document.getElementById("field"), ${options});`;
  if (kind === "react")
    return `import { DEFAULT_SETTINGS } from "${PACKAGE}";\nimport { JiraiBoard } from "${PACKAGE}/react";\n\nexport function Field() {\n  return (\n    <JiraiBoard\n      settings={${settings}}\n      material="${material}"\n      style={{ maxWidth: ${size} }}\n    />\n  );\n}`;
  if (kind === "vue")
    return `<script setup lang="ts">\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${imported}\n\nconst box = ref<HTMLElement>();\nlet field: ReturnType<typeof mountJirai> | undefined;\nonMounted(() => {\n  field = mountJirai(box.value!, ${options});\n});\nonBeforeUnmount(() => field?.destroy());\n</script>\n\n<template>\n  <div ref="box" style="${boxStyle(size)}"></div>\n</template>`;
  if (kind === "svelte")
    return `<script lang="ts">\n  import { onMount } from "svelte";\n  ${imported.replace("\n", "\n  ")}\n\n  let box: HTMLElement;\n  onMount(() => {\n    const field = mountJirai(box, ${options});\n    return () => field.destroy();\n  });\n</script>\n\n<div bind:this={box} style="${boxStyle(size)}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";\n${imported}\n\n@Component({\n  selector: "app-field",\n  template: \`<div #box style="${boxStyle(size)}"></div>\`,\n})\nexport class FieldComponent implements OnDestroy {\n  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;\n  private field?: ReturnType<typeof mountJirai>;\n  constructor() {\n    afterNextRender(() => {\n      this.field = mountJirai(this.box.nativeElement, ${options});\n    });\n  }\n  ngOnDestroy() {\n    this.field?.destroy();\n  }\n}`;
  const src = embedAddress(choice, base).replaceAll("&", "&amp;");
  return `<iframe\n  src="${src}"\n  title="Jirai: ${grid}"\n  width="${size}"\n  height="${frameHeight(size)}"\n  loading="lazy"\n  style="border: 0; max-width: 100%"\n></iframe>`;
}
