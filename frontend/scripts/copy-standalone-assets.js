/**
 * Copies public/ and .next/static/ into .next/standalone/ so the standalone
 * server can serve static assets. Run after `next build` (e.g. as postbuild).
 * Cross-platform (Node.js fs) for Windows and Unix.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const publicDir = path.join(root, "public");
const staticDir = path.join(root, ".next", "static");
const standaloneNext = path.join(standalone, ".next");

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      copyRecursive(path.join(src, name), path.join(dest, name));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

if (!fs.existsSync(standalone)) {
  console.error("Missing .next/standalone. Run 'next build' with output: 'standalone' first.");
  process.exit(1);
}

if (fs.existsSync(publicDir)) {
  copyRecursive(publicDir, path.join(standalone, "public"));
  console.log("Copied public/ -> .next/standalone/public");
}

if (fs.existsSync(staticDir)) {
  copyRecursive(staticDir, path.join(standaloneNext, "static"));
  console.log("Copied .next/static -> .next/standalone/.next/static");
}

console.log("Standalone assets ready. Deploy the .next/standalone folder and run: node server.js");
