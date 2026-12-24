// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the kinds of board, their looks and the code.
// The panel starts from the field the page is showing and follows it, named in <html data-chosen>.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import { embedAddress, snippet, USUAL } from "./snippets.js";

const GRIDS = ["square", "orthogonal", "hex", "wrap"];
const SHAPES = ["rectangle", "heart", "star", "hexagon"];
const MATERIALS = ["wood", "ivory", "slate"];
const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a kind of board, then take the code for your page.",
    shape: "Shape",
    material: "Board material",
    size: "Size",
    grids: { square: "Square", orthogonal: "Four neighbours", hex: "Hexagonal", wrap: "Wraparound" },
    shapes: { rectangle: "Rectangle", heart: "Heart", star: "Star", hexagon: "Hexagon" },
    materials: { wood: "Wood", ivory: "Ivory", slate: "Slate" },
    credit: "Jirai is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "盤の種類を選ぶと、ページ用のコードをコピーできます。",
    shape: "形",
    material: "盤の素材",
    size: "サイズ",
    grids: { square: "正方形", orthogonal: "上下左右", hex: "六角形", wrap: "端がつながる" },
    shapes: { rectangle: "長方形", heart: "ハート", star: "星", hexagon: "六角形" },
    materials: { wood: "木", ivory: "象牙色", slate: "石板" },
    credit: "Jirai は MIT ライセンスのオープンソースです。",
  },
};

const panel = document.getElementById("embed-panel");
const rows = {
  shape: document.getElementById("embed-shape"),
  material: document.getElementById("embed-material"),
};
const sizes = document.getElementById("embed-size");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL };
let followed = null;

const now = () => ({ ...choices, lang: lang() });

/** The picture the code makes: the board itself, ready to play. */
function preview() {
  const at = now();
  const board = document.createElement("jirai-board");
  for (const name of ["grid", "shape", "material", "lang"]) board.setAttribute(name, at[name]);
  board.style.cssText = `display: block; width: 100%; max-width: ${at.size}px`;
  return board;
}

function buttons(holder, values, words, name) {
  holder.replaceChildren(
    ...values.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = value;
      button.textContent = words[value];
      button.disabled = name === "shape" && choices.grid === "wrap" && value !== "rectangle";
      button.setAttribute("aria-pressed", String(value === choices[name]));
      button.addEventListener("click", () => {
        choices[name] = value;
        refresh();
      });
      return button;
    }),
  );
}

function refresh() {
  if (choices.grid === "wrap") choices.shape = "rectangle";
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  for (const name of ["shape", "material", "size"])
    document.getElementById(`embed-${name}-label`).textContent = words[name];
  buttons(rows.shape, SHAPES, words.shapes, "shape");
  buttons(rows.material, MATERIALS, words.materials, "material");
  for (const button of sizes.querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(Number(button.dataset.value) === choices.size));
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(at.size));
  panel.items = GRIDS.map((id) => ({
    id,
    label: words.grids[id],
    words: `${WORDS.en.grids[id]} ${WORDS.ja.grids[id]}`,
  }));
  panel.value = at.grid;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** The page's field, taken up when it changes. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === followed) return;
  followed = said;
  Object.assign(choices, JSON.parse(said));
}

for (const button of sizes.querySelectorAll("button"))
  button.addEventListener("click", () => {
    choices.size = Number(button.dataset.value);
    refresh();
  });
panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason !== "pick") return;
  choices.grid = detail.value;
  refresh();
});
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
