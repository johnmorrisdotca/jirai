# Agents: jirai

- **Ports.** Only 8625 to 8649 (this repo's block): 8625 preview server (`node scripts/serve.mjs`), 8626 browser tests (`playwright.config.ts`, which starts the preview on it), 8627 pictures, 8628 and up for anything else and for worktrees. Every server and Playwright run names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
