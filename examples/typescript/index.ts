import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";

const game = play(newGame(DEFAULT_SETTINGS), { kind: "reveal", cell: 40 });
console.log(game.status);

// @ts-expect-error a cell is a number, not words
const wrong: number = "40";
console.log(typeof wrong);
