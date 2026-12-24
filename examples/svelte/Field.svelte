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
