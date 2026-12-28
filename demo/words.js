export const BOARD_TITLES = {
  square: { en: "Square field", ja: "正方形の盤" },
  orthogonal: { en: "Orthogonal field", ja: "直交の盤" },
  hex: { en: "Hexagonal field", ja: "六角形の盤" },
  wrap: { en: "Wraparound field", ja: "つながる盤" },
};

export const PAGE_WORDS = {
  pageDocs: { en: "Docs", ja: "ドキュメント" },
  pageApi: { en: "API", ja: "API" },
  nameLink: { en: "About the name", ja: "名前について" },
  pitch: {
    en: "Minesweeper on square, hexagonal and joined boards, with no need to guess.",
    ja: "正方形や六角形の盤、端がつながる盤で遊ぶ、推測のいらないマインスイーパー。",
  },
  name: { en: "Jirai (地雷) is Japanese for a land mine.", ja: "Jirai（地雷）は、地面に埋められた爆弾のこと。" },
  foot: { en: "Read the clues and leave the mines alone.", ja: "数字を手がかりに、地雷を避けます。" },
  mines: { en: "mines", ja: "地雷" },
  game: { en: "The game", ja: "ゲーム" },
  builder: { en: "Embed builder", ja: "埋め込みコードの作成" },
  copied: {
    en: "Link copied.",
    ja: "リンクをコピーしました。",
  },
  field: {
    en: "Your field",
    ja: "あなたの盤",
  },
  deduced: {
    en: "Every move can be deduced",
    ja: "推理だけで解ける",
  },
  verified: {
    en: "The board is checked before you play.",
    ja: "遊ぶ前に、解けることを確かめます。",
  },
  "new": {
    en: "Lay a new field",
    ja: "新しい盤を作る",
  },
  random: {
    en: "Another seed",
    ja: "別のシード",
  },
  daily: {
    en: "Today’s field",
    ja: "今日の盤",
  },
  share: {
    en: "Share this field",
    ja: "盤を共有",
  },
  local: {
    en: "All play stays on your device.",
    ja: "記録はこの端末に保存します。",
  },
  ruleseyebrow: {
    en: "The rules are small",
    ja: "ルールは簡単",
  },
  ruleshead: {
    en: "Read. Mark. Uncover.",
    ja: "読んで、印をつけて、開ける。",
  },
  goal: {
    en: "Open every safe cell to win. Hit a mine and you lose.",
    ja: "地雷のないマスをすべて開けたら勝ちです。地雷を踏むと負けです。",
  },
  open: {
    en: "Click or tap a cell to open it. Your first cell is safe.",
    ja: "マスをクリックするか、タップして開けます。最初のマスは安全です。",
  },
  rule1: {
    en: "A number tells you how many neighbouring cells hide a mine. Empty ground opens out on its own.",
    ja: "数字は周りにある地雷の数です。地雷がない場所はまとめて開きます。",
  },
  rule2: {
    en: "Right-click, hold or tap in Mark mode to flag a cell. Flags are notes.",
    ja: "右クリックか長押しで旗を立てます。「印を付ける」を選ぶと、タップでも旗を立てられます。旗はメモです。",
  },
  rule3: {
    en: "When the flags around a number match it, tap the number to open its neighbours.",
    ja: "周りの旗の数が数字と同じなら、数字を押すと周りのマスを開けます。",
  },
  keys: {
    en: "Use the arrows to move, Enter to open, F or Space to mark.",
    ja: "矢印キーで移動、Enterで開き、FかSpaceで印を付けます。",
  },
  orthohead: {
    en: "Four neighbours",
    ja: "隣は四つ",
  },
  ortho: {
    en: "Orthogonal Jirai counts only the cells above, below, left and right. It is a separate rules variant from the eight-neighbour square board.",
    ja: "直交版では上下左右の四マスだけを数えます。八方向の正方形盤とは別のルールです。",
  },
  hexhead: {
    en: "Six neighbours",
    ja: "隣は六つ",
  },
  hex: {
    en: "Hexagons change the patterns: no diagonals, and six directions to read.",
    ja: "六角形では斜めの隣がなく、六方向の数字を読みます。",
  },
  wraphead: {
    en: "No outside edge",
    ja: "端のない盤",
  },
  wrap: {
    en: "Wraparound joins left to right and top to bottom. A corner has eight neighbours too.",
    ja: "左右の端と上下の端がつながります。角のマスにも隣が八つあります。",
  },
  proofhead: {
    en: "A fair deduction",
    ja: "推理で解ける盤",
  },
  proof: {
    en: "No-guess fields are verified from the opening you choose. The mines stay fixed after that.",
    ja: "選んだ最初のマスから推理で解けることを確かめます。その後、地雷は動きません。",
  },
  label0: {
    en: "Board",
    ja: "盤",
  },
  label1: {
    en: "Level",
    ja: "レベル",
  },
  label2: {
    en: "Width",
    ja: "幅",
  },
  label3: {
    en: "Height",
    ja: "高さ",
  },
  label4: {
    en: "Mines",
    ja: "地雷",
  },
  label5: {
    en: "First opening",
    ja: "最初のマス",
  },
  label6: {
    en: "Board material",
    ja: "盤の素材",
  },
  label7: {
    en: "Markers",
    ja: "印",
  },
  label8: {
    en: "Seed",
    ja: "シード",
  },
  option0: {
    en: "Square · eight neighbours",
    ja: "正方形 · 隣は八つ",
  },
  optionOrthogonal: {
    en: "Orthogonal · four neighbours",
    ja: "直交 · 隣は四つ",
  },
  option1: {
    en: "Hexagonal · six neighbours",
    ja: "六角形 · 隣は六つ",
  },
  option2: {
    en: "Wraparound · opposite edges join",
    ja: "つながる盤 · 向かいの端が隣",
  },
  option6: {
    en: "Choose your own",
    ja: "自分で選ぶ",
  },
  option7: {
    en: "An empty patch · cell and neighbours safe",
    ja: "周りも安全な空き地",
  },
  option8: {
    en: "A safe cell · may begin on a number",
    ja: "安全な一マス · 数字から始まることも",
  },
  option9: {
    en: "Wood",
    ja: "木",
  },
  option10: {
    en: "Ivory",
    ja: "象牙色",
  },
  option11: {
    en: "Slate",
    ja: "石板",
  },
  option12: {
    en: "Flags",
    ja: "旗",
  },
  option13: {
    en: "Stones",
    ja: "石",
  },
  option14: {
    en: "Flowers",
    ja: "花",
  },
};

Object.assign(PAGE_WORDS, {
  shapeLabel: { en: "Shape", ja: "形" },
  shapeRectangle: { en: "Rectangle", ja: "長方形" },
  shapeHeart: { en: "Heart", ja: "ハート" },
  shapeStar: { en: "Star", ja: "星" },
  shapeHexagon: { en: "Hexagon outline", ja: "六角形の輪郭" },
  levelEasy: { en: "Easy · 9 × 9 / 10 mines", ja: "初級 · 9 × 9 / 地雷10" },
  levelMedium: { en: "Medium · 16 × 16 / 40 mines", ja: "中級 · 16 × 16 / 地雷40" },
  levelHard: { en: "Hard · 30 × 16 / 99 mines", ja: "上級 · 30 × 16 / 地雷99" },
  levelExtraHard: { en: "Extra-hard · 40 × 24 / 240 mines", ja: "超上級 · 40 × 24 / 地雷240" },
  hugeEasy: { en: "Huge easy · 32 × 32 / 126 mines", ja: "巨大初級 · 32 × 32 / 地雷126" },
  hugeMedium: { en: "Huge medium · 32 × 32 / 160 mines", ja: "巨大中級 · 32 × 32 / 地雷160" },
  hugeHard: { en: "Huge hard · 32 × 32 / 211 mines", ja: "巨大上級 · 32 × 32 / 地雷211" },
  hugeExtraHard: { en: "Huge extra-hard · 32 × 32 / 256 mines", ja: "巨大超上級 · 32 × 32 / 地雷256" },
  sizeWide: { en: "Wide · 21 × 9 / 24 mines", ja: "横長 · 21 × 9 / 地雷24" },
  sizeTall: { en: "Tall · 9 × 21 / 24 mines", ja: "縦長 · 9 × 21 / 地雷24" },
});
