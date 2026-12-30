// Shows the website on your own computer: npm run preview, then open http://localhost:4173
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url))), PORT = Number(process.env.PORT ?? 4173);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".webp": "image/webp" };

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = resolve(ROOT, `.${path.endsWith("/") ? `${path}index.html` : path}`);
    if (!file.startsWith(ROOT + sep) || !TYPES[extname(file)]) throw new Error("not a page");
    const content = await readFile(file);
    response.writeHead(200, { "Content-Type": TYPES[extname(file)], "Cache-Control": "no-store" }).end(content);
  } catch { response.writeHead(404).end("Not found"); }
}).listen(PORT, "127.0.0.1", () => console.log(`Open http://localhost:${PORT}    (stop with Ctrl+C)`));
