// The 3D catalog: every structure of the model, with the text we wrote for it
// (when there is any) and its link to the 2D atlas.

import { CURATED_3D, GROUPS_3D } from '../data/structures3d.js';
import { LINKS } from '../data/links.js';
import { SYSTEMS_3D } from '../data/systems3d.js';
import { normalizeText } from './text.js';

export const SIDE_LABEL = { left: 'lado esquerdo', right: 'lado direito', mid: '' };

export function structureId(key, side) {
  return side === 'mid' ? key : `${key}.${side}`;
}

// Does this structure match one link target?
function matches(structure, target) {
  if (typeof target === 'string') {
    const [key, side] = target.split('.');
    return structure.key === key && (!side || structure.side === side);
  }
  if (target instanceof RegExp) return target.test(structure.key);
  return structure.system === target.system;
}

export function buildCatalog(manifest) {
  const byId = new Map();
  const list = [];
  const uberonById = new Map();
  const idsByUberon = new Map();

  for (const link of LINKS) {
    const ids = [];
    for (const s of manifest.structures) {
      if (link.targets.some((t) => matches(s, t))) ids.push(structureId(s.key, s.side));
    }
    if (!ids.length) continue;
    idsByUberon.set(link.uberon, ids);
    for (const id of ids) if (!uberonById.has(id)) uberonById.set(id, link.uberon);
  }

  const groupOf = new Map();
  for (const [label, keys] of GROUPS_3D) for (const k of keys) groupOf.set(k, label);

  for (const s of manifest.structures) {
    const id = structureId(s.key, s.side);
    const curated = CURATED_3D[s.key] ?? null;
    const system = SYSTEMS_3D[s.system];
    const sideWord = s.side === 'left' ? 'esquerdo' : s.side === 'right' ? 'direito' : '';
    const item = {
      ...s,
      id,
      curated,
      uberon: uberonById.get(id) ?? null,
      label: curated?.namePt ?? s.nameEn,
      // Portuguese names do not say the side; the English names already do.
      sideLabel: SIDE_LABEL[s.side],
      hasText: Boolean(curated || uberonById.get(id)),
      group: groupOf.get(s.key) ?? null,
    };
    const suffix = curated && s.side !== 'mid' ? ` · ${s.side === 'left' ? 'esquerdo' : 'direito'}` : '';
    item.listLabel = item.label + suffix;
    item.title = curated && item.sideLabel ? `${item.label} · ${item.sideLabel}` : item.label;
    item.searchText = normalizeText(
      [item.label, s.nameEn, curated?.nameTa, item.group, curated?.searchTerms, system.name, sideWord].filter(Boolean).join(' ')
    );
    byId.set(id, item);
    list.push(item);
  }

  return { byId, list, idsByUberon, idOf: (s) => structureId(s.key, s.side) };
}
