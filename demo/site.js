import {
  activeCells,
  DEFAULT_SETTINGS,
  dailySeed,
  gameProgress,
  hugeSettings,
  levelNamed,
  levelSettings,
  PRESETS,
} from "./dist/index.js";

// A level, or a huge field of one (`huge-easy`, `huge-extra-hard` …): its name and whether it is the huge size.
const levelOf = (value) => {
  const huge = typeof value === "string" && value.toLowerCase().startsWith("huge-");
  const level = levelNamed(huge ? value.slice(5) : value);
  return level === null ? null : { level, huge };
};
const sizeOfLevel = (value, board) => {
  const { level, huge } = levelOf(value);
  return (huge ? hugeSettings : levelSettings)(level, board);
};

import { mountJirai } from "./dist/play-entry.js";
import { PAGE_WORDS } from "./words.js";

const form = document.querySelector("#settings");
const notice = document.querySelector("#notice");
const params = new URLSearchParams(location.search);
// A level (or one of its older names: beginner, intermediate, expert) sets the size first; an explicit width, height or mines still wins.
if (levelOf(params.get("level"))) {
  form.elements.preset.value = params.get("level").toLowerCase().startsWith("huge-")
    ? `huge-${levelOf(params.get("level")).level}`
    : levelOf(params.get("level")).level;
  for (const name of ["grid", "shape"]) if (params.has(name)) form.elements[name].value = params.get(name);
  applyLevel();
}
for (const name of ["width", "height", "mines", "seed", "grid", "shape", "opening", "material", "pieces"])
  if (params.has(name)) form.elements[name].value = params.get(name);
if (params.has("noGuess")) form.elements.noGuess.checked = params.get("noGuess") === "1";
let language = params.get("language") === "ja" ? "ja" : "en";
const read = () => ({
  ...DEFAULT_SETTINGS,
  width: Number(form.elements.width.value),
  height: Number(form.elements.height.value),
  mines: Number(form.elements.mines.value),
  seed: Number(form.elements.seed.value),
  grid: form.elements.grid.value,
  shape: form.elements.shape.value,
  opening: form.elements.opening.value,
  noGuess: form.elements.noGuess.checked,
});
const appearance = () => ({ material: form.elements.material.value, pieces: form.elements.pieces.value, language });
let saved;
try {
  if (!location.search) saved = localStorage.getItem("jirai:progress:1") ?? undefined;
} catch {
  /* Storage can be disabled; play still works. */
}
let table;
const options = {
  settings: read(),
  progress: saved,
  ...appearance(),
  onChange(game) {
    try {
      localStorage.setItem("jirai:progress:1", gameProgress(game));
    } catch {
      /* A host may deny storage. */
    }
    document.querySelector("#board-subtitle").textContent =
      `${game.settings.width} × ${game.settings.height} · ${game.settings.mines} ${language === "ja" ? "地雷" : "mines"}`;
  },
  onError(error) {
    notice.textContent = error.message;
  },
};
try {
  table = mountJirai(document.querySelector("#game"), options);
} catch {
  table = mountJirai(document.querySelector("#game"), { ...options, settings: DEFAULT_SETTINGS, progress: undefined });
}
const restored = table.game().settings;
for (const name of ["width", "height", "mines", "seed", "grid", "shape", "opening"])
  form.elements[name].value = restored[name] ?? "rectangle";
form.elements.noGuess.checked = restored.noGuess;
syncPreset();
function heading() {
  document.querySelector("#board-title").textContent = (
    language === "ja"
      ? { square: "正方形の盤", orthogonal: "直交の盤", hex: "六角形の盤", wrap: "つながる盤" }
      : { square: "Square field", orthogonal: "Orthogonal field", hex: "Hexagonal field", wrap: "Wraparound field" }
  )[table.game().settings.grid];
  name();
}
/** The header line and the embed panel follow the field on the page. */
function name() {
  const { grid, shape } = table.game().settings;
  const header = document.querySelector("kazoku-page-header");
  const titles = {
    en: { square: "Square field", orthogonal: "Orthogonal field", hex: "Hexagonal field", wrap: "Wraparound field" },
    ja: { square: "正方形の盤", orthogonal: "直交の盤", hex: "六角形の盤", wrap: "つながる盤" },
  };
  if (header)
    header.texts = {
      en: { name: "Jirai 地雷", what: titles.en[grid], description: header.getAttribute("description") },
      ja: { name: "地雷 Jirai", what: titles.ja[grid], description: header.getAttribute("description-ja") },
    };
  document.documentElement.dataset.chosen = JSON.stringify({ grid, shape, material: form.elements.material.value });
}
heading();
function begin() {
  notice.textContent = "";
  try {
    table.load(read());
    table.set(appearance());
    heading();
  } catch (error) {
    notice.textContent = error.message;
  }
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  begin();
});
form.elements.preset.addEventListener("change", () => {
  if (levelOf(form.elements.preset.value)) {
    shapeLimits();
    applyLevel();
    return;
  }
  const preset = PRESETS[form.elements.preset.value];
  if (preset) {
    form.elements.shape.value = "rectangle";
    shapeLimits();
    for (const name of ["width", "height", "mines"]) form.elements[name].value = preset[name];
  }
});
for (const name of ["width", "height", "mines"]) form.elements[name].addEventListener("input", syncPreset);
for (const key of ["material", "pieces"])
  form.elements[key].addEventListener("change", () => {
    table.set(appearance());
    name();
  });
document.querySelector("#random").addEventListener("click", () => {
  form.elements.seed.value = crypto.getRandomValues(new Uint32Array(1))[0];
  begin();
});
document.querySelector("#daily").addEventListener("click", () => {
  form.elements.shape.value = "rectangle";
  shapeLimits();
  for (const name of ["width", "height", "mines"]) form.elements[name].value = PRESETS.easy[name];
  form.elements.preset.value = "easy";
  form.elements.noGuess.checked = true;
  form.elements.opening.value = "clear";
  form.elements.seed.value = dailySeed(new Date().toISOString().slice(0, 10), form.elements.grid.value);
  begin();
  table.play(
    Math.floor(table.game().settings.height / 2) * table.game().settings.width +
      Math.floor(table.game().settings.width / 2),
  );
});
document.querySelector("#share").addEventListener("click", async () => {
  const game = table.game();
  const url = new URL(location.href);
  url.search = "";
  for (const [key, value] of Object.entries({ ...game.settings, ...appearance() }))
    url.searchParams.set(key, typeof value === "boolean" ? (value ? "1" : "0") : String(value));
  if (game.board) url.searchParams.set("first", String(game.board.first));
  url.searchParams.set("lang", language);
  try {
    await navigator.clipboard.writeText(url.href);
    notice.textContent = "Link copied. It includes the seed and the opening cell.";
  } catch {
    notice.textContent = url.href;
  }
});

if (params.has("first")) table.play(Number(params.get("first")));

function translate() {
  document.documentElement.lang = language;
  document.querySelector(".field-kanji").hidden = language === "ja";
  document.querySelectorAll("[data-say]").forEach((el) => {
    const words = PAGE_WORDS[el.dataset.say];
    if (words) el.textContent = words[language];
  });

  const settings = table.game().settings;
  document.querySelector("#board-subtitle").textContent =
    `${settings.width} × ${settings.height} · ${settings.mines} ${language === "ja" ? "地雷" : "mines"}`;
  heading();
}
translate();

const pageWords = Object.fromEntries(
  ["en", "ja"].map((lang) => [
    lang,
    {
      ...Object.fromEntries(Object.entries(PAGE_WORDS).map(([key, value]) => [key, value[lang]])),
      pageDocs: lang === "ja" ? "ドキュメント" : "Docs",
      pageApi: "API",
      nameLink: lang === "ja" ? "名前について" : "About the name",
      pitch:
        lang === "ja"
          ? "四近傍の直交盤、正方形、六角形、端がつながる盤の地雷パズル。盤の大きさ、地雷の数、素材と印を選び、数字を手がかりに安全なマスを開けましょう。"
          : "Minesweeper on orthogonal four-neighbour grids, squares, hexagons and a board whose edges join. Choose the size, mine count, material and markers; read the numbers and open every safe cell.",
      name:
        lang === "ja" ? "Jirai（地雷）は、地面に埋められた爆弾のこと。" : "Jirai (地雷) is Japanese for a land mine.",
      foot: lang === "ja" ? "数字を手がかりに、地雷を避けます。" : "Read the clues and leave the mines alone.",
    },
  ]),
);
const pageLanguage = globalThis.familyLanguage({
  id: "jirai",
  words: pageWords,
  onChange: (lang) => {
    docsLink(lang);
    language = lang;
    translate();
    table.set(appearance());
  },
});
if (params.has("language")) pageLanguage.set(language);
else {
  language = pageLanguage.lang;
  translate();
  table.set(appearance());
}

function shapeLimits() {
  const shaped = form.elements.shape.value !== "rectangle";
  form.elements.grid.querySelector('[value="wrap"]').disabled = shaped;
  if (shaped && form.elements.grid.value === "wrap") form.elements.grid.value = "square";
  form.elements.width.min = form.elements.height.min = shaped ? "9" : "3";
}
function applyLevel() {
  if (levelOf(form.elements.preset.value) === null) return;
  const size = sizeOfLevel(form.elements.preset.value, {
    grid: form.elements.grid.value,
    shape: form.elements.shape.value,
  });
  for (const name of ["width", "height", "mines"]) form.elements[name].value = size[name];
}
// Show which level the numbers in the form make, or Choose your own when they make none.
function syncPreset() {
  const now = ["width", "height", "mines"].map((name) => Number(form.elements[name].value)).join("x");
  const grid = form.elements.grid.value;
  const shape = form.elements.shape.value;
  const level = [
    "easy",
    "medium",
    "hard",
    "extra-hard",
    "huge-easy",
    "huge-medium",
    "huge-hard",
    "huge-extra-hard",
  ].find((name) => {
    const size = sizeOfLevel(name, { grid, shape });
    return `${size.width}x${size.height}x${size.mines}` === now;
  });
  const preset =
    shape === "rectangle"
      ? ["wide", "tall"].find((name) => ["width", "height", "mines"].map((key) => PRESETS[name][key]).join("x") === now)
      : undefined;
  form.elements.preset.value = level ?? preset ?? "custom";
}
form.elements.shape.addEventListener("change", () => {
  shapeLimits();
  if (levelOf(form.elements.preset.value)) {
    applyLevel();
    return;
  }
  if (form.elements.shape.value !== "rectangle") {
    form.elements.width.value = Math.max(17, Number(form.elements.width.value));
    form.elements.height.value = Math.max(17, Number(form.elements.height.value));
    form.elements.mines.value = Math.max(1, Math.floor(activeCells(read()).length * 0.12));
    form.elements.preset.value = "custom";
  }
});
// The hexagon outline is a different cut-out under hexagonal rules, so a level's mine count follows the grid too.
form.elements.grid.addEventListener("change", () => {
  if (levelOf(form.elements.preset.value) && form.elements.shape.value !== "rectangle") applyLevel();
});
shapeLimits();

function docsLink(lang) {
  document
    .querySelector('[data-say="pageDocs"]')
    ?.setAttribute("href", lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink(pageLanguage.lang);
