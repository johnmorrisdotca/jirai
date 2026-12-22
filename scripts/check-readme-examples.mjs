// Runs the examples in the README and the guides it split into, after a build: each runnable block goes in its own file
// under .readme-examples/, which imports the package by its name exactly as a reader would (the package names itself through its
// `exports`, so this is the built package in this checkout). TypeScript blocks are type-checked together with the compiler's
// own strictness and then run; JavaScript blocks are run. Flags on the fence: `no-run` type-checks and does not run (the block
// needs a browser or a server), `no-check` skips the block (an excerpt). Failures identify the source file and line.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { parts } from "./readme-lint.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const sources = ["README.md", "docs/guides/more-examples.md", "docs/guides/field-reference.md"];
const work = join(root, ".readme-examples");
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const blocks = [];
for (const source of sources) {
  const markdown = readFileSync(join(root, source), "utf8").replace(/\r\n/g, "\n");
  for (const part of parts(markdown)) {
    if (part.type !== "code") continue;
    const [language, ...flags] = part.info.split(/\s+/);
    if (!["ts", "js", "mjs"].includes(language) || flags.includes("no-check")) continue;
    const typescript = language === "ts";
    // Each block is a module with its own names and imports.
    const file = join(work, `example-${blocks.length}.${typescript ? "ts" : "mjs"}`);
    writeFileSync(file, `${part.body}\nexport {};\n`);
    blocks.push({ file, source, line: part.line, typescript, run: !flags.includes("no-run") });
  }
}
if (!blocks.length) {
  console.error("The README and its guides have no examples to run");
  process.exit(1);
}

let failed = 0;
const typed = blocks.filter((block) => block.typescript);
if (typed.length) {
  writeFileSync(
    join(work, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: { target: "ES2022", lib: ["dom", "dom.iterable", "es2023"], module: "esnext", moduleResolution: "bundler", strict: true, noEmit: true, skipLibCheck: true, jsx: "react-jsx", types: [] },
      include: typed.map((block) => block.file.slice(work.length + 1)),
    }),
  );
  const checked = spawnSync(process.execPath, [join(root, "node_modules", "typescript", "bin", "tsc"), "-p", join(work, "tsconfig.json")], { cwd: root, encoding: "utf8" });
  if (checked.status !== 0) {
    failed += 1;
    const lineOf = (text) => text.replace(/\.readme-examples\/example-(\d+)\.ts\((\d+),(\d+)\)/g, (_, index, row, column) => {
      const { source, line } = blocks[Number(index)];
      return `${source}:${line + Number(row)}:${column} (block at line ${line})`;
    });
    console.error(`FAIL type check of the documented examples:\n${lineOf(checked.stdout + checked.stderr)}`);
  } else console.log(`ok   ${typed.length} TypeScript block${typed.length === 1 ? "" : "s"} type-check`);
}
for (const block of blocks) {
  if (!block.run) continue;
  const ran = spawnSync(process.execPath, [block.file], { cwd: root, encoding: "utf8", timeout: 60_000 });
  if (ran.status !== 0) {
    failed += 1;
    console.error(`FAIL ${block.source} line ${block.line}: the block did not run\n${(ran.stderr || ran.stdout).trim().split("\n").slice(0, 12).join("\n")}`);
  } else console.log(`ok   ${block.source} line ${block.line} ran${ran.stdout.trim() ? `: ${ran.stdout.trim().split("\n").slice(0, 4).join(" | ").slice(0, 110)}` : ""}`);
}
rmSync(work, { recursive: true, force: true });
if (failed) {
  console.error(`${failed} checks failed for ${blocks.length} documented examples`);
  process.exit(1);
}
console.log(`all ${blocks.length} of ${pkg.name}'s documented examples hold`);
