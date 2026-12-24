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
