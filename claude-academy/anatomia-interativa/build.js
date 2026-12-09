// Monta o index.html final: otimiza os dois SVGs e embute tudo
// (SVGs, CSS e JavaScript) em um único arquivo, sem nenhum fetch.
//
// Uso: npm run build

const fs = require('fs');
const path = require('path');
const { optimize } = require('svgo');
const config = require('./svgo.config.js');

const raiz = __dirname;
const pastaSvg = path.join(
  raiz,
  'node_modules',
  '@ebi-gene-expression-group',
  'anatomogram',
  'lib',
  'svg'
);

const ler = (...partes) => fs.readFileSync(path.join(raiz, ...partes), 'utf8');

// IDs que precisam sobreviver à otimização.
const idsImportantes = (svg) =>
  new Set(
    [...svg.matchAll(/\bid="((?:UBERON|CL)_\d+|LAYER_[A-Z]+)"/g)].map((m) => m[1])
  );

// Otimiza um SVG e prefixa todos os IDs (os dois SVGs vão para o mesmo HTML
// e compartilham IDs como UBERON_0000956; sem prefixo haveria conflito,
// inclusive nos <use xlink:href="#...">).
function preparar(arquivo, prefixo) {
  const original = fs.readFileSync(path.join(pastaSvg, arquivo), 'utf8');
  const otimizado = optimize(original, { path: arquivo, ...config }).data;

  const antes = idsImportantes(original);
  const depois = idsImportantes(otimizado);
  const perdidos = [...antes].filter((id) => !depois.has(id));
  if (perdidos.length) {
    throw new Error(
      `${arquivo}: o SVGO removeu IDs importantes: ${perdidos.join(', ')}`
    );
  }

  const comPrefixo = otimizado
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefixo}${id}"`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefixo}${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefixo}${id})`);

  const kb = (n) => (n / 1024).toFixed(0) + ' KB';
  console.log(
    `${arquivo}: ${kb(original.length)} -> ${kb(comPrefixo.length)} (${antes.size} IDs conferidos)`
  );
  return comPrefixo;
}

const svgCorpo = preparar('homo_sapiens.male.svg', 'corpo_');
const svgEncefalo = preparar('homo_sapiens.brain.svg', 'encefalo_');

// Usamos função no replace para o "$" dentro dos arquivos não ser interpretado.
const substituir = (texto, marcador, conteudo) =>
  texto.replace(marcador, () => conteudo);

let html = ler('src', 'template.html');
html = substituir(html, '{{STYLES}}', ler('src', 'styles.css'));
html = substituir(html, '{{SVG_CORPO}}', svgCorpo);
html = substituir(html, '{{SVG_ENCEFALO}}', svgEncefalo);
html = substituir(html, '{{DATA}}', ler('src', 'data.js'));
html = substituir(html, '{{AUDIO}}', ler('src', 'audio.js'));
html = substituir(html, '{{APP}}', ler('src', 'app.js'));

fs.writeFileSync(path.join(raiz, 'index.html'), html);
console.log(`index.html gerado: ${(html.length / 1024).toFixed(0)} KB`);
