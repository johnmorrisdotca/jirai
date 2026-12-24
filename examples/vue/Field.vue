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
