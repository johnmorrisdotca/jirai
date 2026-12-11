// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineJirai, type JiraiElement } from "./element.ts";
import { newGame, play } from "./game.ts";
import { makeBoard } from "./generate.ts";
import { DEFAULT_SETTINGS } from "./jirai.constants.ts";
import type { Board, Settings } from "./jirai.types.ts";
import { gameFromProgress, gameProgress } from "./keep.ts";
import { mountJirai } from "./mount.ts";
import { JiraiBoard } from "./react.tsx";

const settings: Settings = { ...DEFAULT_SETTINGS, width: 3, height: 3, mines: 1, noGuess: false, opening: "safe" };

afterEach(() => {
  cleanup();
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

describe("the React player", () => {
  it("keeps saved play on rerender, uses the latest callback and starts fresh on a new key", async () => {
    const user = userEvent.setup();
    const before = vi.fn();
    const after = vi.fn();
    const saved = gameProgress(play(newGame(settings), { kind: "mark", cell: 0 }));
    const { rerender } = render(<JiraiBoard key="saved" progress={saved} onChange={before} />);
    const board = () => within(screen.getByRole("group", { name: "Minesweeper board" }));

    rerender(<JiraiBoard key="saved" settings={DEFAULT_SETTINGS} onChange={after} />);
    expect(board().getAllByRole("button")).toHaveLength(9);
    board().getByRole("button", { name: "1, 1: flagged" }).focus();
    await user.keyboard("{ArrowRight}f");

    expect(board().getByRole("button", { name: "1, 2: flagged" })).toBe(document.activeElement);
    expect(before).not.toHaveBeenCalled();
    expect(after).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        moves: [
          { kind: "mark", cell: 0 },
          { kind: "mark", cell: 1 },
        ],
      }),
    );

    rerender(<JiraiBoard key="new" settings={settings} controls={false} />);
    expect(board().getAllByRole("button", { name: /covered$/ })).toHaveLength(9);
    expect(screen.queryByRole("button", { name: "Hint" })).toBeNull();
  });

  it("finishes a restored game once when a player opens a mine", async () => {
    const user = userEvent.setup();
    const onFinish = vi.fn();
    const opened = play(newGame(settings), { kind: "reveal", cell: 4 });
    const mine = opened.board!.mines.indexOf(true);
    const name = `${Math.floor(mine / settings.width) + 1}, ${(mine % settings.width) + 1}`;
    render(<JiraiBoard progress={gameProgress(opened)} onFinish={onFinish} />);

    await user.click(screen.getByRole("button", { name: `${name}: covered` }));
    expect(screen.getByRole("status").textContent).toMatch(/^A mine\./);
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ status: "lost", exploded: mine }));

    await user.click(screen.getByRole("button", { name: `${name}: mine` }));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});

it("explains a hint, saves its assisted status and preserves play when a load fails", async () => {
  const user = userEvent.setup();
  const host = document.createElement("div");
  const caption = document.createElement("p");
  host.append(caption);
  document.body.append(host);
  const initial = play(newGame({ ...DEFAULT_SETTINGS, noGuess: false, seed: 7 }), { kind: "reveal", cell: 40 });
  const mounted = mountJirai(host, { progress: gameProgress(initial) });

  try {
    await user.click(screen.getByRole("button", { name: "Hint" }));
    const suggested = screen.getByRole("button", { name: "4, 1: covered" });
    expect(suggested.getAttribute("data-hint")).toBe("true");
    expect(screen.getByRole("status").textContent).toBe("This cell is safe. The neighbouring count settles it.");

    const saved = mounted.progress();
    expect(gameFromProgress(saved)).toEqual({ ...initial, helped: true });
    expect(() => mounted.load(settings, "invalid progress")).toThrow("Invalid saved Minesweeper game.");
    expect(mounted.progress()).toBe(saved);

    mounted.load(settings);
    expect(mounted.game()).toEqual(newGame(settings));
    expect(screen.getAllByRole("button", { name: /covered$/ })).toHaveLength(9);
  } finally {
    mounted.destroy();
  }
  expect([...host.children]).toEqual([caption]);
});

describe("the custom element", () => {
  it("applies attributes, keeps notes across appearance changes and restores saved play", () => {
    defineJirai();
    const element = document.createElement("jirai-board") as JiraiElement;
    element.options = { settings };
    element.cols = 4;
    element.lang = "ja";
    element.setAttribute("aria-label", "Original label");
    element.label = "練習用の盤";
    const load = vi.fn();
    element.addEventListener("jirai-load", load);
    document.body.append(element);

    expect(load).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ detail: { settings: { ...settings, width: 4 }, day: null } }),
    );
    const labelled = screen.getByRole("group", { name: "練習用の盤" });
    expect(within(labelled).getByRole("group", { name: "地雷の盤" })).toBeTruthy();
    element.play(0, true);
    const saved = element.progress();
    element.pieces = "flowers";
    element.label = null;
    expect(element.getAttribute("aria-label")).toBe("Original label");
    expect(element.getAttribute("role")).toBeNull();
    expect(screen.getByRole("button", { name: "1, 1: 旗" }).textContent).toBe("✿");
    expect(load).toHaveBeenCalledTimes(1);

    element.restart();
    expect(screen.getByRole("button", { name: "1, 1: 未開封" })).toBeTruthy();
    element.progress = saved;
    expect(screen.getByRole("button", { name: "1, 1: 旗" })).toBeTruthy();
    expect(element.progress()).toBe(saved);

    const error = vi.fn();
    element.addEventListener("jirai-error", error);
    element.progress = "not a saved game";
    expect(element.game()).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Invalid saved Minesweeper game.");
    expect(error).toHaveBeenCalledTimes(1);
    element.removeAttribute("progress");
    expect(screen.getByRole("button", { name: "1, 1: 未開封" })).toBeTruthy();

    element.remove();
    expect(element.game()).toBeNull();
    expect(element.childElementCount).toBe(0);
  });

  it("keeps one opening in flight, reports a worker failure and lets the player retry", () => {
    const workers: OpeningWorker[] = [];
    class OpeningWorker {
      onmessage?: (event: MessageEvent<{ board?: Board; error?: string }>) => void;
      postMessage = vi.fn();
      terminate = vi.fn();

      constructor() {
        workers.push(this);
      }
    }
    vi.stubGlobal("Worker", OpeningWorker);
    defineJirai();
    const element = document.createElement("jirai-board") as JiraiElement;
    const onError = vi.fn();
    element.options = { settings, onError };
    document.body.append(element);

    element.play(4);
    element.play(0);
    expect(workers).toHaveLength(1);
    expect(workers[0]!.postMessage).toHaveBeenCalledExactlyOnceWith({ settings, first: 4 });
    expect(screen.getByRole("group", { name: "Minesweeper board" }).getAttribute("aria-busy")).toBe("true");
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "2, 2: covered" }).disabled).toBe(true);

    workers[0]!.onmessage?.(new MessageEvent("message", { data: { error: "No board in the search budget" } }));
    expect(onError).toHaveBeenCalledExactlyOnceWith(new Error("No board in the search budget"));
    expect(workers[0]!.terminate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "2, 2: covered" }).disabled).toBe(false);

    element.play(4);
    workers[1]!.onmessage?.(new MessageEvent("message", { data: { board: makeBoard(settings, 4) } }));
    expect(element.game()?.marks[4]).toBe("open");
    expect(element.game()?.board?.mines[4]).toBe(false);
    expect(workers[1]!.terminate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("group", { name: "Minesweeper board" }).getAttribute("aria-busy")).toBe("false");

    element.restart();
    element.play(4);
    element.remove();
    expect(workers[2]!.terminate).toHaveBeenCalledTimes(1);
  });
});
