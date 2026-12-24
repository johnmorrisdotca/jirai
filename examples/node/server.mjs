// A server plays a move by the rules. No DOM, no browser globals.
import { DEFAULT_SETTINGS, newGame, play } from "@johnmorrisdotca/jirai";

const game = play(newGame(DEFAULT_SETTINGS), { kind: "reveal", cell: 40 });
console.log(game.status);
