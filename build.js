// Buduje dist/kompas.min.js z src/kompas.js:  npm run build
const fs = require("fs"), { minify } = require("terser");
const wersja = require("./package.json").version;
(async () => {
  const src = fs.readFileSync("src/kompas.js", "utf8");
  if (!src.includes(`wersja: "${wersja}"`)) throw new Error(`src/kompas.js ma inną wersję niż package.json (${wersja})`);
  const out = await minify(src, { compress: true, mangle: true, format: { comments: false,
    preamble: `/*! Kompas ${wersja} – analiza zachowań odwiedzających po ich zgodzie. github.com/jakubpustelnik111/kompas */` } });
  fs.writeFileSync("dist/kompas.min.js", out.code + "\n");
  console.log("dist/kompas.min.js", out.code.length, "B");
})();
