import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const previewPath = path.join(rootDir, "dist", "preview", "index.html");

const clients = new Set();
let building = false;
let rebuildTimer = null;

function broadcastReload() {
  for (const res of clients) {
    try {
      res.write("data: reload\n\n");
    } catch {
      clients.delete(res);
    }
  }
}

function runBuild() {
  if (building) return;
  building = true;
  const child = spawn(process.execPath, [path.join(rootDir, "scripts", "build-themes.mjs")], {
    cwd: rootDir,
    stdio: "inherit",
  });
  child.on("close", (code) => {
    building = false;
    if (code === 0) {
      broadcastReload();
    }
  });
}

function scheduleRebuild() {
  if (rebuildTimer) clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    rebuildTimer = null;
    runBuild();
  }, 250);
}

function startWatchers() {
  const watchTargets = [
    path.join(rootDir, "tokens"),
    path.join(rootDir, "scripts", "lib"),
    path.join(rootDir, "packages", "obsidian-kubai-icons", "styles.css"),
  ];
  for (const target of watchTargets) {
    if (!fs.existsSync(target)) continue;
    fs.watch(target, { recursive: fs.statSync(target).isDirectory() }, () => {
      scheduleRebuild();
    });
  }
}

function createServer() {
  return http.createServer((req, res) => {
    const urlPath = (req.url || "/").split("?")[0];

    if (urlPath === "/events") {
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        Connection: "keep-alive",
      });
      res.write("retry: 1000\n\n");
      clients.add(res);
      req.on("close", () => clients.delete(res));
      return;
    }

    if (urlPath === "/rebuild" && req.method === "POST") {
      runBuild();
      res.writeHead(202, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (urlPath === "/" || urlPath === "/index.html") {
      if (!fs.existsSync(previewPath)) {
        res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Preview not built yet. Run npm run build first.");
        return;
      }
      const html = fs.readFileSync(previewPath, "utf8");
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      });
      res.end(html);
      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  });
}

async function listenWithFallback(ports) {
  for (const port of ports) {
    const server = createServer();
    try {
      await new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(port, "127.0.0.1", () => resolve());
      });
      return { server, port };
    } catch (err) {
      if (err && err.code === "EADDRINUSE") {
        server.close();
        continue;
      }
      throw err;
    }
  }
  throw new Error(`No available port in ${ports.join(", ")}`);
}

async function main() {
  startWatchers();
  const { port } = await listenWithFallback([4173, 4174, 4175, 4176, 4177, 4178, 4179, 4180]);
  console.log(`Pelagic Glass Preview Studio running at http://127.0.0.1:${port}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
