import { afterEach, expect, it, vi } from "vitest";
import { DEFAULT_SETTINGS } from "./jirai.constants.ts";

afterEach(() => vi.unstubAllGlobals());

it("answers a valid opening request and reports an invalid one without losing the listener", async () => {
  const messages = new EventTarget();
  const postMessage = vi.fn();
  vi.stubGlobal("self", { addEventListener: messages.addEventListener.bind(messages), postMessage });
  await import("./worker.ts");

  const settings = { ...DEFAULT_SETTINGS, noGuess: false };
  messages.dispatchEvent(new MessageEvent("message", { data: { settings, first: -1 } }));
  expect(postMessage).toHaveBeenNthCalledWith(1, { error: expect.any(String) });

  messages.dispatchEvent(new MessageEvent("message", { data: { settings, first: 40 } }));
  expect(postMessage).toHaveBeenNthCalledWith(2, {
    board: expect.objectContaining({ settings, first: 40 }),
  });
  const board = postMessage.mock.calls[1]![0].board;
  expect(board.mines.filter(Boolean)).toHaveLength(settings.mines);
  expect(board.mines[40]).toBe(false);
});
