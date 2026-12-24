import { DEFAULT_SETTINGS } from "@johnmorrisdotca/jirai";
import { mountJirai } from "@johnmorrisdotca/jirai/play";

// <div id="field" style="max-width: 480px"></div>
mountJirai(document.getElementById("field"), {
  settings: { ...DEFAULT_SETTINGS, grid: "square", shape: "rectangle" },
  material: "wood",
});
