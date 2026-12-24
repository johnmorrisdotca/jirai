// Builds the standalone game into site/ for GitHub Pages: the page, filled here with the family's shared head, header,
// footer and frame, with the family's stylesheet, Jirai's own, the page's script and the compiled library beside it.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "jirai";
const pkg = JSON.parse(await readFile("package.json", "utf8"));
const ALT = "Jirai: a hexagonal minesweeper field on a wooden board, opened from its middle, with its numbers showing.";
const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='42' text-anchor='middle' fill='%23f3efe4'%3E地雷%3C/text%3E%3C/svg%3E";
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];
const scripts = `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>`;
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what, whatJa, description, descriptionJa) =>
  pageHeaderHtml({
    en: { name: "Jirai 地雷", what, description },
    ja: { name: "地雷 Jirai", what: whatJa, description: descriptionJa },
  });
const credits = pageCreditsHtml(
  {
    en: ["The fields, the hints and the drawing are the Jirai package's own (MIT)."],
    ja: ["盤の作成、ヒント、描画には、Jirai パッケージ（MIT）を使っています。"],
  },
  { href: "https://github.com/johnmorrisdotca/jirai/blob/main/LICENSE" },
);
await rm("site", { recursive: true, force: true });
await mkdir("site", { recursive: true });
await cp("demo", "site", { recursive: true });
await cp("dist", "site/dist", { recursive: true });
await cp("LICENSE", "site/LICENSE");
const head = `${familyHead({
  id,
  title: "Jirai 地雷 — Minesweeper with no-guess boards",
  description:
    "Minesweeper in squares, hexagons, or on a board whose edges join. Seeded, configurable, and playable without guessing. Free and open source, in English and Japanese.",
  ogTitle: "Jirai 地雷 — Minesweeper with no-guess boards",
  ogDescription: "Minesweeper on shaped, hexagonal and wraparound boards, with verified no-guess fields.",
})}
    ${thumbnailHead(pkg, { alt: ALT })}
    <link rel="icon" href="${icon}">`;
const parts = {
  header: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
const page = (await readFile("demo/index.html", "utf8"))
  .replace("<!--family:head-->", () => head)
  .replace("<!--frame:header-->", () =>
    headerOf(
      "Square field",
      "正方形の盤",
      "Minesweeper on square, hexagonal and joined boards, with no need to guess.",
      "正方形や六角形の盤、端がつながる盤で遊ぶ、推測のいらないマインスイーパー。",
    ),
  )
  .replace("<!--frame:credits-->", () => credits)
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]);
await writeFile("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
const theme = await readFile("demo/jirai-theme.css", "utf8");
await writeFile(
  "site/family.css",
  `${(await readFile(familyCssPath(), "utf8")).trimEnd()}

kazoku-page-header { margin-bottom: 12px; }
/* The header keeps the same rows and height in both languages. */
header .intro {
  flex: 1 1 0;
  min-height: 5.25rem;
}
header .name a {
  white-space: nowrap;
}
@media (max-width: 1079px) {
  header .intro {
    flex-basis: 100%;
  }
}
@media (max-width: 799px) {
  header .intro {
    min-height: 6.75rem;
  }
}
@media (max-width: 480px) {
  header .intro {
    min-height: 8.25rem;
  }
  header nav a {
    padding: 0 2px;
  }
}
.card { margin-top: 24px; border: 1px solid var(--rule); border-radius: var(--radius); background: var(--surface); }
.card h2 { font-size: 1.05rem; }
.card p { color: var(--muted); font-size: 0.9rem; }
.card ~ kazoku-page-credits { display: block; margin-top: 24px; }
.embed-options { display: grid; gap: 8px; }
.embed-options fieldset { min-inline-size: 0; margin: 0; }
`,
);
await writeFile("site/api.css", `${API_CSS}\n${theme}`);
await writeFile(
  "site/api.html",
  apiPage({
    id,
    name: "Jirai",
    icon,
    header: headerOf(
      "API reference",
      "API リファレンス（英語）",
      "Every export of the Jirai package, with its signature and documentation.",
      "Jirai パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
    ),
    credits,
  }),
);

await writeFile(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Jirai 地雷 — Minesweeper with no-guess boards",
    description: "Choose a minefield, preview it and copy its embed code.",
  }),
  builderHeader: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
await writeFile(
  "site/builder.html",
  (await readFile("demo/builder.html", "utf8"))
    .replace("<!--family:head-->", () => builderParts.builderHead)
    .replace("<!--frame:header-->", () =>
      headerOf(
        "Embed builder",
        "埋め込みコードの作成",
        "Choose a minefield, preview it and copy its embed code.",
        "地雷の盤を選び、プレビューを確認して、埋め込み用のコードをコピーできます。",
      ),
    )
    .replace("<!--frame:credits-->", () => credits)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);

const embedCredits = pageCreditsHtml(
  { en: ["A field from the Jirai package (MIT)."], ja: ["Jirai パッケージ（MIT）の盤です。"] },
  { href: "https://johnmorrisdotca.github.io/jirai/", embed: true },
);
await writeFile(
  "site/embed/index.html",
  (await readFile("demo/embed/index.html", "utf8")).replace("<!--frame:credits-->", () => embedCredits),
);

const bundle = (options) =>
  build({ bundle: true, format: "esm", target: "es2022", legalComments: "none", logLevel: "warning", ...options });
await bundle({
  stdin: {
    contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";',
    resolveDir: ".",
  },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
console.log("The standalone game is in site/. Serve it over HTTP to play.");
