// esbuild bundler — bundles TSX to dist/assets/main.js (dev-style bundle, no eval).
import { build } from "esbuild";

await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  outfile: "dist/assets/main.js",
  format: "iife",
  target: "es2019",
  jsx: "transform",
  jsxFactory: "React.createElement",
  jsxFragment: "React.Fragment",
  loader: { ".ts": "ts", ".tsx": "tsx", ".css": "css" },
  minify: true,
  logLevel: "info",
});

// Emit the page shell alongside the bundle so dist/ is complete and self-contained.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("dist", { recursive: true });
copyFileSync("index.html", "dist/index.html");
console.log("frontend built -> dist/assets/main.js + dist/index.html");
