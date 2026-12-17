// Optimizes the two Anatomogram SVGs (body and brain) and writes them to
// src/assets/svg/, ready to be imported with `?raw` by the 2D viewer.
//
// The source SVGs come from the npm package
// @ebi-gene-expression-group/anatomogram (Apache-2.0). It is NOT a dependency
// of this project, because it is large and only needed for this one-off step:
//
//   npm pack @ebi-gene-expression-group/anatomogram
//   tar -xzf ebi-gene-expression-group-anatomogram-*.tgz
//   npm run prepare:svg -- ./package/lib/svg
//
// Usage: node tools/prepare-svg.mjs <folder with the original SVGs>

import fs from 'node:fs';
import path from 'node:path';
import { optimize } from 'svgo';

const sourceDir = process.argv[2];
if (!sourceDir) {
  console.error('Usage: node tools/prepare-svg.mjs <folder with the original SVGs>');
  process.exit(1);
}

// cleanupIds must stay OFF: the UBERON IDs (e.g. UBERON_0000948 = heart) are
// how the app finds each structure. The English <title> elements are removed
// because the names come from our data, in Portuguese.
const config = {
  multipass: true,
  plugins: [
    { name: 'preset-default', params: { overrides: { cleanupIds: false } } },
    'removeTitle',
    'removeDimensions',
  ],
};

const importantIds = (svg) =>
  new Set([...svg.matchAll(/\bid="((?:UBERON|CL)_\d+|LAYER_[A-Z]+)"/g)].map((m) => m[1]));

// Both SVGs go into the same page and share IDs (e.g. UBERON_0000956).
// The prefix avoids the clash, including in the <use xlink:href="#..."> references.
function prepare(file, prefix, outName) {
  const original = fs.readFileSync(path.join(sourceDir, file), 'utf8');
  const optimized = optimize(original, { path: file, ...config }).data;

  const before = importantIds(original);
  const after = importantIds(optimized);
  const lost = [...before].filter((id) => !after.has(id));
  if (lost.length) throw new Error(`${file}: SVGO removed important IDs: ${lost.join(', ')}`);

  const prefixed = optimized
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefix}${id}"`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefix}${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}${id})`);

  const out = path.join('src', 'assets', 'svg', outName);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, prefixed);
  console.log(`${file}: ${(original.length / 1024).toFixed(0)} KB -> ${(prefixed.length / 1024).toFixed(0)} KB (${before.size} IDs checked)`);
}

prepare('homo_sapiens.male.svg', 'body_', 'body.svg');
prepare('homo_sapiens.brain.svg', 'brain_', 'brain.svg');
