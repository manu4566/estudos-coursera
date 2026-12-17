// Extracts the left lower limb (hip, thigh, leg, foot) from the packaged
// Human Atlas geometry (BodyParts3D 4.0, CC BY 4.0) into one compact binary
// file plus a manifest, so the page can embed it with no network request.
//
// Usage:
//   node tools/extract-3d.js <dir with atlas.json and body-N.bin> <output dir>
//
// Output:
//   leg.bin   per mesh: float32 positions, int16 normals, uint16 indices
//   leg.json  manifest: one entry per mesh, with the structure key it belongs to

const fs = require('fs');
const path = require('path');

const [, , inputDir, outDir] = process.argv;
if (!inputDir || !outDir) {
  console.error('Usage: node tools/extract-3d.js <input dir> <output dir>');
  process.exit(1);
}

// Structure key -> rules matched against the English mesh name (left side only).
// The keys are the ones used by src/data3d.js.
const GROUPS = {
  // Hip and gluteal region
  gluteus_maximus: [/^left gluteus maximus$/],
  gluteus_medius: [/^left gluteus medius$/],
  gluteus_minimus: [/^left gluteus minimus$/],
  piriformis: [/^left piriformis$/],
  gemellus_superior: [/^left gemellus superior$/],
  gemellus_inferior: [/^left gemellus inferior$/],
  obturator_internus: [/^left obturator internus$/],
  obturator_externus: [/^left obturator externus$/],
  quadratus_femoris: [/^left quadratus femoris$/],
  iliacus: [/^left iliacus$/],
  psoas_major: [/^left psoas major$/],
  tensor_fasciae_latae: [/^left tensor fasciae latae$/],
  // Thigh
  sartorius: [/^left sartorius$/],
  rectus_femoris: [/^left rectus femoris$/],
  vastus_lateralis: [/^left vastus lateralis$/],
  vastus_medialis: [/^left vastus medialis$/],
  vastus_intermedius: [/^left vastus intermedius$/],
  biceps_femoris: [/left biceps femoris$/],
  semitendinosus: [/^left semitendinosus$/],
  semimembranosus: [/^left semimembranosus$/],
  gracilis: [/^left gracilis$/],
  pectineus: [/^left pectineus$/],
  adductor_longus: [/^left adductor longus$/],
  adductor_brevis: [/^left adductor brevis$/],
  adductor_magnus: [/^left adductor (magnus|minimus)$/],
  // Leg
  gastrocnemius: [/left gastrocnemius$/],
  soleus: [/^left soleus$/],
  plantaris: [/^left plantaris$/],
  popliteus: [/^left popliteus$/],
  tibialis_anterior: [/^left tibialis anterior$/],
  tibialis_posterior: [/^left tibialis posterior$/],
  fibularis_longus: [/^left fibularis longus$/],
  fibularis_brevis: [/^left fibularis brevis$/],
  fibularis_tertius: [/^left fibularis tertius$/],
  extensor_digitorum_longus: [/^left extensor digitorum longus$/],
  extensor_hallucis_longus: [/^left extensor hallucis longus$/],
  flexor_digitorum_longus: [/^left flexor digitorum longus$/],
  flexor_hallucis_longus: [/^left flexor hallucis longus$/],
  // Foot (intrinsic muscles grouped)
  foot_intrinsics: [
    /^(first|second|third|fourth) lumbrical of left foot$/,
    /^(first|second|third) plantar interosseous of left foot$/,
    /^(abductor digiti minimi|flexor digiti minimi brevis|opponens digiti minimi) of left foot$/,
    /^left abductor hallucis$/,
    /^left flexor digitorum brevis$/,
    /^left flexor accessorius$/,
    /^left extensor hallucis brevis$/,
    /head of left (flexor hallucis brevis|adductor hallucis)$/,
  ],
  // Bones
  hip_bone: [/^left hip bone$/],
  sacrum: [/^sacrum$/],
  femur: [/^left femur$/],
  patella: [/^left patella$/],
  tibia: [/^left tibia$/],
  fibula: [/^left fibula$/],
  talus: [/^left talus$/],
  calcaneus: [/^left calcaneus$/],
  tarsals_other: [
    /^navicular bone of left foot$/,
    /^left cuboid bone$/,
    /^left (medial|intermediate|lateral) cuneiform bone$/,
  ],
  metatarsals: [/^left (first|second|third|fourth|fifth) metatarsal bone$/],
  toe_phalanges: [/phalanx of left (big|second|third|fourth|little) toe$/],
  sesamoids_foot: [/^sesamoid bone of left foot$/],
};

const BONE_KEYS = new Set([
  'hip_bone', 'sacrum', 'femur', 'patella', 'tibia', 'fibula', 'talus',
  'calcaneus', 'tarsals_other', 'metatarsals', 'toe_phalanges', 'sesamoids_foot',
]);

const atlas = JSON.parse(fs.readFileSync(path.join(inputDir, 'atlas.json'), 'utf8'));
const chunks = new Map();
const chunk = (n) => {
  if (!chunks.has(n)) chunks.set(n, fs.readFileSync(path.join(inputDir, `body-${n}.bin`)));
  return chunks.get(n);
};

// Vessels, nerves and so on share names such as "... of left foot".
const WANTED_SYSTEMS = new Set(['muscular', 'skeletal', 'connective']);

const keyFor = (part) => {
  if (!WANTED_SYSTEMS.has(part.system)) return null;
  const name = part.name.toLowerCase();
  let matches = Object.entries(GROUPS)
    .filter(([, rules]) => rules.some((r) => r.test(name)))
    .map(([key]) => key);
  // Only used to break ties. The dataset files the fibularis and tibialis
  // muscles under "skeletal", so the system alone cannot be trusted.
  if (matches.length > 1) {
    const wantsBone = part.system === 'skeletal';
    matches = matches.filter((key) => BONE_KEYS.has(key) === wantsBone);
  }
  if (matches.length > 1) throw new Error(`Ambiguous: ${part.name} -> ${matches}`);
  return matches[0] ?? null;
};

const meshes = [];
const buffers = [];
let offset = 0;
const align4 = () => {
  const pad = (4 - (offset % 4)) % 4;
  if (pad) { buffers.push(Buffer.alloc(pad)); offset += pad; }
};
const push = (buf) => { align4(); const at = offset; buffers.push(buf); offset += buf.length; return at; };

const seen = new Set();
const bounds = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };

for (const part of atlas.parts) {
  const key = keyFor(part);
  if (!key) continue;
  if (part.vertexCount > 65535) throw new Error(`${part.name}: too many vertices for uint16`);
  seen.add(key);

  const src = chunk(part.chunk);
  const positions = src.subarray(part.positions, part.positions + part.vertexCount * 12);
  const normals = src.subarray(part.normals, part.normals + part.vertexCount * 6);
  const u32 = new Uint32Array(src.buffer.slice(src.byteOffset + part.indices, src.byteOffset + part.indices + part.indexCount * 4));
  const u16 = Buffer.from(new Uint16Array(u32).buffer);

  meshes.push({
    key,
    id: part.id,
    nameEn: part.name,
    vertexCount: part.vertexCount,
    indexCount: part.indexCount,
    pos: push(positions),
    nrm: push(normals),
    idx: push(u16),
  });
  for (let i = 0; i < 3; i++) {
    bounds.min[i] = Math.min(bounds.min[i], part.bounds[0][i]);
    bounds.max[i] = Math.max(bounds.max[i], part.bounds[1][i]);
  }
}

const missing = Object.keys(GROUPS).filter((k) => !seen.has(k));
if (missing.length) throw new Error(`Keys with no mesh: ${missing.join(', ')}`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'leg.bin'), Buffer.concat(buffers));
fs.writeFileSync(path.join(outDir, 'leg.json'), JSON.stringify({ bounds, meshes }));

const triangles = meshes.reduce((n, m) => n + m.indexCount / 3, 0);
console.log(`${meshes.length} meshes, ${Object.keys(GROUPS).length} structures, ${triangles} triangles, ${(offset / 1024).toFixed(0)} KB`);
