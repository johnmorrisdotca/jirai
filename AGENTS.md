# Agents: jirai

- **Ports.** Only 8625 to 8649 (this repo's block): 8625 preview server (`node scripts/serve.mjs`), 8626 browser tests (`playwright.config.ts`, which starts the preview on it), 8627 pictures, 8628 and up for anything else and for worktrees. Every server and Playwright run names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
- **Gate.** `pnpm lint` runs Biome with the published Kazoku UI config. `pnpm check` runs lint, the build, strict TypeScript, Vitest with V8 coverage, the presentation and packed-package checks, and the file-size check. `pnpm test --coverage` runs the coverage gate on its own. The floors for lines, branches, functions and statements may only rise.
- **Browser tests.** `TEST_PORT=8626 pnpm test:demo` builds and tests the demo and docs with Playwright on desktop and phone, including axe scans and screenshot comparisons. The screenshots use the Linux Chromium image pinned in CI. Use an explicitly assigned free port in a worktree.

`pnpm check` で Biome、厳格な型チェック、Vitest のカバレッジ、ビルドと配布用パッケージを確認します。カバレッジの下限は引き上げのみです。`TEST_PORT=8626 pnpm test:demo` で Playwright の操作テストと axe の検査を実行し、CI の Linux 環境ではスクリーンショットも比較します。
