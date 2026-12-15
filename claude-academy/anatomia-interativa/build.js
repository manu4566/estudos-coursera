// Builds the final index.html: optimizes the two SVGs and inlines everything
// (SVGs, CSS and JavaScript) into a single file, with no fetch at all.
//
// Usage: npm run build

const fs = require('fs');
const path = require('path');
const { optimize } = require('svgo');
const config = require('./svgo.config.js');

const root = __dirname;
const svgDir = path.join(
  root,
  'node_modules',
  '@ebi-gene-expression-group',
  'anatomogram',
  'lib',
  'svg'
);

const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');

// IDs that must survive the optimization.
const importantIds = (svg) =>
  new Set(
    [...svg.matchAll(/\bid="((?:UBERON|CL)_\d+|LAYER_[A-Z]+)"/g)].map((m) => m[1])
  );

// Optimizes an SVG and prefixes every ID (both SVGs go into the same HTML
// and share IDs such as UBERON_0000956; without a prefix there would be a
// conflict, including in the <use xlink:href="#..."> references).
function prepare(file, prefix) {
  const original = fs.readFileSync(path.join(svgDir, file), 'utf8');
  const optimized = optimize(original, { path: file, ...config }).data;

  const before = importantIds(original);
  const after = importantIds(optimized);
  const lost = [...before].filter((id) => !after.has(id));
  if (lost.length) {
    throw new Error(
      `${file}: SVGO removed important IDs: ${lost.join(', ')}`
    );
  }

  const prefixed = optimized
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefix}${id}"`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefix}${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}${id})`);

  const kb = (n) => (n / 1024).toFixed(0) + ' KB';
  console.log(
    `${file}: ${kb(original.length)} -> ${kb(prefixed.length)} (${before.size} IDs checked)`
  );
  return prefixed;
}

const svgBody = prepare('homo_sapiens.male.svg', 'body_');
const svgBrain = prepare('homo_sapiens.brain.svg', 'brain_');

// We use a function in replace so the "$" inside the files is not interpreted.
const substitute = (text, marker, content) =>
  text.replace(marker, () => content);

let html = read('src', 'template.html');
html = substitute(html, '{{STYLES}}', read('src', 'styles.css'));
html = substitute(html, '{{SVG_BODY}}', svgBody);
html = substitute(html, '{{SVG_BRAIN}}', svgBrain);
html = substitute(html, '{{DATA}}', read('src', 'data.js'));
html = substitute(html, '{{AUDIO}}', read('src', 'audio.js'));
html = substitute(html, '{{APP}}', read('src', 'app.js'));

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`index.html generated: ${(html.length / 1024).toFixed(0)} KB`);
