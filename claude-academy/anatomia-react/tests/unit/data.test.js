import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STRUCTURES_2D, SYSTEMS_2D } from '../../src/data/structures2d.js';
import { CURATED_3D, REGIONS_3D } from '../../src/data/structures3d.js';
import { LAYERS, SYSTEMS_3D } from '../../src/data/systems3d.js';
import { LINKS } from '../../src/data/links.js';
import { entryFrom2D, entryFrom3D } from '../../src/data/entries.js';
import { buildCatalog } from '../../src/lib/catalog3d.js';
import { AVAILABILITY } from '../../src/lib/svg2d.js';
import { normalizeText } from '../../src/lib/text.js';

const modelsDir = path.resolve('public/models');
const manifest = JSON.parse(fs.readFileSync(path.join(modelsDir, 'manifest.json'), 'utf8'));
const catalog = buildCatalog(manifest);

describe('2D atlas', () => {
  it('every structure with text exists in at least one illustration', () => {
    const missing = Object.keys(STRUCTURES_2D).filter((id) => !AVAILABILITY[id]);
    expect(missing).toEqual([]);
  });

  it('every structure belongs to a known system and has the text fields', () => {
    for (const s of Object.values(STRUCTURES_2D)) {
      expect(SYSTEMS_2D[s.system], s.id).toBeDefined();
      expect(s.namePt, s.id).toBeTruthy();
      expect(s.summary, s.id).toBeTruthy();
    }
  });

  it('builds an entry for every structure', () => {
    for (const id of Object.keys(STRUCTURES_2D)) {
      const entry = entryFrom2D(id, catalog);
      expect(entry.rows.length, id).toBeGreaterThan(0);
    }
  });
});

describe('3D model files', () => {
  it('every system in the manifest has a file of the declared size', () => {
    for (const [system, info] of Object.entries(manifest.systems)) {
      expect(SYSTEMS_3D[system], `${system} has no name in systems3d.js`).toBeDefined();
      expect(fs.statSync(path.join(modelsDir, info.file)).size, system).toBe(info.bytes);
    }
  });

  it('every mesh lies inside its file and is aligned', () => {
    for (const s of manifest.structures) {
      const size = manifest.systems[s.system].bytes;
      for (const m of s.meshes) {
        expect(m.pos % 4).toBe(0);
        expect(m.nrm % 2).toBe(0);
        expect(m.idx % 2).toBe(0);
        expect(m.pos + m.vc * 12).toBeLessThanOrEqual(size);
        expect(m.nrm + m.vc * 6).toBeLessThanOrEqual(size);
        expect(m.idx + m.ic * 2).toBeLessThanOrEqual(size);
        expect(m.ic % 3, `${s.key}: not whole triangles`).toBe(0);
      }
    }
  });

  it('structure ids are unique', () => {
    const ids = manifest.structures.map((s) => `${s.key}|${s.side}`);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every layer only lists known systems, and every system is in a layer', () => {
    const inLayers = LAYERS.flatMap((l) => l.systems);
    for (const system of inLayers) expect(SYSTEMS_3D[system]).toBeDefined();
    for (const system of Object.keys(manifest.systems)) expect(inLayers, system).toContain(system);
  });
});

describe('3D content', () => {
  it('every structure we wrote text for exists in the model, on both sides', () => {
    const keys = new Set(manifest.structures.map((s) => s.key));
    const missing = Object.keys(CURATED_3D).filter((k) => !keys.has(k));
    expect(missing).toEqual([]);
  });

  it('the text of each curated structure is complete', () => {
    for (const [key, s] of Object.entries(CURATED_3D)) {
      expect(s.namePt, key).toBeTruthy();
      expect(s.nameTa, key).toBeTruthy();
      expect(s.summary, key).toBeTruthy();
      expect(s.action.length, key).toBeGreaterThan(0);
      expect(s.clinical.length, key).toBeGreaterThan(0);
      expect(REGIONS_3D.some((r) => r.id === s.region), key).toBe(true);
      if (s.type === 'muscle') for (const f of ['origin', 'insertion', 'nerve', 'artery']) expect(s[f], `${key}.${f}`).toBeTruthy();
      else expect(s.facts.length, key).toBeGreaterThan(0);
    }
  });

  it('builds an entry for every structure of the model', () => {
    for (const s of catalog.list) {
      const entry = entryFrom3D(s);
      expect(entry.namePt, s.id).toBeTruthy();
      expect(entry.rows.length, s.id).toBeGreaterThan(0);
    }
  });
});

describe('links between 2D and 3D', () => {
  it('every link points to a real 2D structure and to at least one 3D structure', () => {
    for (const link of LINKS) {
      expect(STRUCTURES_2D[link.uberon], link.uberon).toBeDefined();
      expect(catalog.idsByUberon.get(link.uberon)?.length, `${link.uberon} (${STRUCTURES_2D[link.uberon]?.namePt}) matches nothing`).toBeGreaterThan(0);
    }
  });

  it('a 3D structure with a link shows the text of its 2D structure', () => {
    const stomach = catalog.byId.get('stomach');
    expect(stomach.uberon).toBe('UBERON_0000945');
    expect(entryFrom3D(stomach).summary).toBe(STRUCTURES_2D.UBERON_0000945.summary);
  });
});

describe('search text', () => {
  it('ignores accents and case', () => {
    expect(normalizeText('Quadríceps FEMORAL')).toBe('quadriceps femoral');
  });

  it('finds the quadriceps by its group name', () => {
    const found = catalog.list.filter((s) => s.searchText.includes('quadriceps')).map((s) => s.key);
    expect(new Set(found)).toEqual(new Set(['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'vastus_intermedius']));
  });
});
