// Builds the 3D model files from the packaged Human Atlas geometry
// (BodyParts3D 4.0, CC BY 4.0): one binary file per body system, plus one
// manifest. The page loads a system only when its layer is turned on.
//
// Usage:
//   node tools/extract-models.mjs <folder with atlas.json and body-N.bin> [output folder]
//
// What it does to the 2,234 source meshes:
//   1. Reads the side (left / right / midline) from the name, so "Left gluteus
//      maximus" and "Right gluteus maximus" become one structure with two sides.
//   2. Gathers meshes into structures (GROUPS in curated-groups.mjs for the ones
//      we wrote content for; one structure per mesh name for the rest).
//   3. Simplifies each mesh with meshoptimizer and drops unused vertices.
//   4. Writes <system>.bin (float32 positions, int16 normals, uint16 indices)
//      and manifest.json (structures, sides, bounds and buffer offsets).

import fs from 'node:fs';
import path from 'node:path';
import { MeshoptSimplifier } from 'meshoptimizer';
import { BONE_KEYS, GROUPS, SYSTEM_OVERRIDES } from './curated-groups.mjs';

const inputDir = process.argv[2];
const outDir = process.argv[3] ?? path.join('public', 'models');
if (!inputDir) {
  console.error('Usage: node tools/extract-models.mjs <input folder> [output folder]');
  process.exit(1);
}

const KEEP_RATIO = 0.5; // share of triangles kept in big meshes
const TARGET_ERROR = 0.06; // 6% of the mesh size
const MIN_INDICES = 900; // smaller meshes are kept as they are

await MeshoptSimplifier.ready;

const atlas = JSON.parse(fs.readFileSync(path.join(inputDir, 'atlas.json'), 'utf8'));
const chunks = new Map();
const chunk = (n) => {
  if (!chunks.has(n)) chunks.set(n, fs.readFileSync(path.join(inputDir, `body-${n}.bin`)));
  return chunks.get(n);
};

/* ------------------------ names, sides and keys ------------------------ */

function describe(part) {
  const lower = part.name.toLowerCase();
  const hasLeft = /\bleft\b/.test(lower);
  const hasRight = /\bright\b/.test(lower);
  const side = hasLeft && !hasRight ? 'left' : hasRight && !hasLeft ? 'right' : 'mid';
  const ruleName = side === 'mid' ? lower : lower.replace(/\bright\b/g, 'left');
  const slug = lower
    .replace(/\b(left|right)\b/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return { side, ruleName, slug };
}

function curatedKey(part, ruleName) {
  let matches = Object.entries(GROUPS)
    .filter(([, rules]) => rules.some((r) => r.test(ruleName)))
    .map(([key]) => key);
  // Tie-break only: the source files some muscles under "skeletal".
  if (matches.length > 1) {
    const wantsBone = part.system === 'skeletal';
    matches = matches.filter((key) => BONE_KEYS.has(key) === wantsBone);
  }
  if (matches.length > 1) throw new Error(`Ambiguous: ${part.name} -> ${matches}`);
  return matches[0] ?? null;
}

// Vessels, nerves and so on share names such as "... of left foot".
const CURATED_SYSTEMS = new Set(['muscular', 'skeletal', 'connective']);

const structures = new Map(); // "key|side" -> structure
const keySystem = new Map();

for (const part of atlas.parts) {
  const { side, ruleName, slug } = describe(part);
  const curated = CURATED_SYSTEMS.has(part.system) && side !== 'mid' ? curatedKey(part, ruleName) : null;
  // The curated rules were written for the left side; "sacrum" has no side.
  const curatedMid = CURATED_SYSTEMS.has(part.system) && side === 'mid' ? curatedKey(part, ruleName) : null;

  let key = curated ?? curatedMid ?? slug;
  const system = SYSTEM_OVERRIDES[key] ?? part.system;

  // The same name in two systems must not share a key.
  const owner = keySystem.get(key);
  if (owner && owner !== system) key = `${key}_${system}`;
  keySystem.set(key, system);

  const id = `${key}|${side}`;
  if (!structures.has(id)) {
    structures.set(id, {
      key,
      side,
      system,
      nameEn: part.name,
      fma: part.conceptId,
      curated: Boolean(curated ?? curatedMid),
      parts: [],
    });
  }
  structures.get(id).parts.push(part);
}

/* ------------------------------ geometry ------------------------------ */

function readMesh(part) {
  const src = chunk(part.chunk);
  const at = src.byteOffset;
  const positions = new Float32Array(src.buffer.slice(at + part.positions, at + part.positions + part.vertexCount * 12));
  const normals = new Int16Array(src.buffer.slice(at + part.normals, at + part.normals + part.vertexCount * 6));
  const indices = new Uint32Array(src.buffer.slice(at + part.indices, at + part.indices + part.indexCount * 4));
  return { positions, normals, indices };
}

function simplify({ positions, normals, indices }) {
  let kept = indices;
  if (indices.length >= MIN_INDICES) {
    const target = Math.max(300, Math.floor((indices.length * KEEP_RATIO) / 3) * 3);
    // Vertices duplicated along seams (same position, different normal) would be
    // treated as borders and block the simplification, so merge them first.
    const remap = MeshoptSimplifier.generatePositionRemap(positions, 3);
    const merged = indices.map((i) => remap[i]);
    [kept] = MeshoptSimplifier.simplify(merged, positions, 3, target, TARGET_ERROR);
  }

  // Drop the vertices that no triangle uses any more.
  const remap = new Int32Array(positions.length / 3).fill(-1);
  let used = 0;
  for (const i of kept) if (remap[i] < 0) remap[i] = used++;
  const newPositions = new Float32Array(used * 3);
  const newNormals = new Int16Array(used * 3);
  for (let old = 0; old < remap.length; old++) {
    const n = remap[old];
    if (n < 0) continue;
    newPositions.set(positions.subarray(old * 3, old * 3 + 3), n * 3);
    newNormals.set(normals.subarray(old * 3, old * 3 + 3), n * 3);
  }
  const newIndices = new Uint16Array(kept.length);
  for (let i = 0; i < kept.length; i++) newIndices[i] = remap[kept[i]];
  if (used > 65535) throw new Error('mesh too big for uint16');
  return { positions: newPositions, normals: newNormals, indices: newIndices, vertexCount: used };
}

/* ------------------------------- writing ------------------------------- */

const bySystem = new Map();
for (const s of structures.values()) {
  if (!bySystem.has(s.system)) bySystem.set(s.system, []);
  bySystem.get(s.system).push(s);
}

fs.mkdirSync(outDir, { recursive: true });
const manifest = {
  version: 'BodyParts3D 4.0',
  bounds: { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] },
  systems: {},
  structures: [],
};
const round = (n) => Math.round(n * 1e4) / 1e4;
let trianglesBefore = 0;
let trianglesAfter = 0;

for (const [system, list] of [...bySystem].sort()) {
  list.sort((a, b) => a.nameEn.localeCompare(b.nameEn));
  const buffers = [];
  let offset = 0;
  const push = (typed) => {
    const pad = (4 - (offset % 4)) % 4;
    if (pad) { buffers.push(Buffer.alloc(pad)); offset += pad; }
    const at = offset;
    const buf = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
    buffers.push(buf);
    offset += buf.length;
    return at;
  };

  for (const s of list) {
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    const meshes = [];
    for (const part of s.parts) {
      const simplified = simplify(readMesh(part));
      trianglesBefore += part.indexCount / 3;
      trianglesAfter += simplified.indices.length / 3;
      meshes.push({
        pos: push(simplified.positions),
        nrm: push(simplified.normals),
        idx: push(simplified.indices),
        vc: simplified.vertexCount,
        ic: simplified.indices.length,
      });
      for (let i = 0; i < 3; i++) {
        min[i] = Math.min(min[i], part.bounds[0][i]);
        max[i] = Math.max(max[i], part.bounds[1][i]);
        manifest.bounds.min[i] = Math.min(manifest.bounds.min[i], part.bounds[0][i]);
        manifest.bounds.max[i] = Math.max(manifest.bounds.max[i], part.bounds[1][i]);
      }
    }
    manifest.structures.push({
      key: s.key,
      side: s.side,
      system,
      nameEn: s.nameEn,
      fma: s.fma,
      curated: s.curated,
      bounds: [min.map(round), max.map(round)],
      meshes,
    });
  }

  const file = `${system}.bin`;
  fs.writeFileSync(path.join(outDir, file), Buffer.concat(buffers));
  manifest.systems[system] = { file, bytes: offset, structures: list.length };
  console.log(`${system.padEnd(14)} ${String(list.length).padStart(4)} structures  ${(offset / 1048576).toFixed(2).padStart(6)} MB`);
}

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest));
const total = Object.values(manifest.systems).reduce((n, s) => n + s.bytes, 0);
console.log(`\n${manifest.structures.length} structures, triangles ${Math.round(trianglesBefore / 1000)}k -> ${Math.round(trianglesAfter / 1000)}k, ${(total / 1048576).toFixed(1)} MB of geometry`);
console.log(`curated: ${manifest.structures.filter((s) => s.curated).length}, manifest: ${(fs.statSync(path.join(outDir, 'manifest.json')).size / 1024).toFixed(0)} KB`);
