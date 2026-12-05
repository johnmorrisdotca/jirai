import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STRINGS, words } from "./strings.ts";

describe("the words", () => {
  it("every language has every English line, none empty", () => {
    expect(Object.keys(STRINGS)).toEqual(["en", "ja", "fr"]);
    for (const language of ["ja", "fr"]) {
      expect(Object.keys(STRINGS[language]), language).toEqual(Object.keys(STRINGS.en));
      for (const line of Object.values(STRINGS[language])) expect(line.trim(), language).not.toBe("");
    }
    expect(words("fr").restart).toBe("Recommencer");
  });

  for (const [code, name] of [
    ["ja", "Japanese"],
    ["fr", "French"],
  ])
    it(`docs/strings-${code}.md is the player's words, English beside ${name} (UPDATE_DOCS=1 pnpm test rewrites it)`, () => {
      const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
      const lines = [
        `# Jirai's words, in English and ${name}`,
        "",
        "Made from `src/strings.ts`; a test fails if the two differ, so this list is never out of date.",
        "",
        `**The ${name} has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please`,
        "open a *Fix a translation* issue with the string's name.",
        "",
        `| Name | English | ${name} |`,
        "| --- | --- | --- |",
        ...Object.keys(STRINGS.en).map(
          (key) => `| \`${key}\` | ${cell(STRINGS.en[key])} | ${cell(STRINGS[code][key])} |`,
        ),
      ];
      const made = `${lines.join("\n")}\n`;
      if (process.env.UPDATE_DOCS === "1") writeFileSync(`docs/strings-${code}.md`, made);
      expect(readFileSync(`docs/strings-${code}.md`, "utf8")).toBe(made);
    });
});
