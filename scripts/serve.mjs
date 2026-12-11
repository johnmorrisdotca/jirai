import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";

const root = resolve("site");
const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 8625 || port > 8649) {
  throw new Error("Set PORT to a free Jirai port (8625–8649).");
}
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};
createServer(async (req, res) => {
  const path = resolve(root, `.${new URL(req.url, "http://localhost").pathname.replace(/\/$/, "/index.html")}`);
  if (path !== root && !path.startsWith(`${root}/`)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    const file = path === root ? `${root}/index.html` : path;
    res.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Jirai is ready on localhost:${port}`));
