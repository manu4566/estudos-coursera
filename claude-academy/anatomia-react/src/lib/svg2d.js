// Helpers for the 2D illustrations (the two Anatomogram SVGs).
//
// The SVGs are third-party markup that React only injects as an HTML string.
// These functions find each structure inside it, give it the classes the CSS
// needs, and report which structures exist in which view.

import bodySvg from '../assets/svg/body.svg?raw';
import brainSvg from '../assets/svg/brain.svg?raw';
import { STRUCTURES_2D, SYSTEMS_2D } from '../data/structures2d.js';

export const VIEWS_2D = {
  body: { svg: bodySvg, prefix: 'body_', label: 'corpo' },
  brain: { svg: brainSvg, prefix: 'brain_', label: 'encéfalo' },
};

// In the body view the head is only a few pixels tall. These brain regions
// would be stacked on top of the brain and block clicking it, so they only
// appear in the brain view.
const BRAIN_VIEW_ONLY = new Set([
  'UBERON_0000956', // cerebral cortex
  'UBERON_0001870', // frontal cortex
  'UBERON_0001871', // temporal lobe
  'UBERON_0000451', // prefrontal cortex
  'UBERON_0002421', // hippocampus
  'UBERON_0001876', // amygdala
]);

// In the brain view every region belongs to the nervous system. To tell them
// apart, each one gets its own warm tone.
const BRAIN_PALETTE = ['#7b5a46', '#a56a3c', '#c08b52', '#8c3f2f', '#a88468', '#5f4535', '#c4986f', '#93694a', '#b0573a'];

const STRUCTURE_KEYS = Object.keys(STRUCTURES_2D);

export function structureColor(key, viewName) {
  const structure = STRUCTURES_2D[key];
  if (viewName === 'brain' && structure.system === 'nervous') {
    return BRAIN_PALETTE[STRUCTURE_KEYS.indexOf(key) % BRAIN_PALETTE.length];
  }
  return SYSTEMS_2D[structure.system].color;
}

// Which structures exist in which view: { UBERON_...: { body: true, brain: false } }.
export const AVAILABILITY = (() => {
  const result = {};
  for (const [viewName, { svg, prefix }] of Object.entries(VIEWS_2D)) {
    const ids = [...svg.matchAll(new RegExp(`id="${prefix}(UBERON_\\d+)"`, 'g'))].map((m) => m[1]);
    for (const id of ids) {
      if (!STRUCTURES_2D[id]) continue;
      if (viewName === 'body' && BRAIN_VIEW_ONLY.has(id)) continue;
      (result[id] ||= {})[viewName] = true;
    }
  }
  return result;
})();

// The original SVGs come with fill:none;stroke:none on everything (and, in some
// versions, visibility:hidden), which makes the structures invisible. Removing
// those inline styles lets the CSS apply the default fill and outline.
function clearStyles(node) {
  for (const n of [node, ...node.querySelectorAll('*')]) {
    n.removeAttribute('fill');
    n.removeAttribute('stroke');
    n.removeAttribute('style');
    n.removeAttribute('visibility');
  }
}

function useTarget(el, prefix) {
  const ref = el.getAttribute('xlink:href') || el.getAttribute('href') || '';
  return ref.replace('#', '').replace(prefix, '');
}

// Prepares one injected SVG. Returns Map(key -> [elements that take the state classes]).
export function registerView(root, viewName) {
  const { prefix } = VIEWS_2D[viewName];
  const targets = new Map();
  const svg = root.querySelector('svg');
  svg.removeAttribute('visibility');

  const outline = svg.querySelector(`[id="${prefix}LAYER_OUTLINE"]`);
  const layer = svg.querySelector(`[id="${prefix}LAYER_EFO"]`);
  if (outline) clearStyles(outline);
  if (!layer) return targets;
  layer.removeAttribute('visibility');
  layer.removeAttribute('style');

  const hide = (el) => el.setAttribute('display', 'none');
  const children = [...layer.children];
  const mains = children.filter((el) => el.localName !== 'use');
  const aliases = children.filter((el) => el.localName === 'use');

  for (const el of mains) {
    const key = el.id.slice(prefix.length);
    // Cells (CL_...) are not part of the atlas.
    if (!key.startsWith('UBERON_') || !STRUCTURES_2D[key] || (viewName === 'body' && BRAIN_VIEW_ONLY.has(key))) {
      hide(el);
      continue;
    }
    clearStyles(el);
    el.classList.add('structure');
    el.style.setProperty('--c', structureColor(key, viewName));
    el.__key = key;
    if (!targets.has(key)) targets.set(key, []);
    targets.get(key).push(el);
  }

  for (const el of aliases) {
    const key = useTarget(el, prefix);
    if (!key.startsWith('UBERON_') || !STRUCTURES_2D[key] || (viewName === 'body' && BRAIN_VIEW_ONLY.has(key))) {
      hide(el);
      continue;
    }
    el.removeAttribute('style');
    el.classList.add('structure-alias');
    el.__key = key;
  }
  return targets;
}

// Large structures go underneath and small ones on top, so that a small organ
// inside a larger one stays clickable. Needs the SVG to be laid out (visible).
export function sortByArea(root, viewName) {
  const layer = root.querySelector(`[id="${VIEWS_2D[viewName].prefix}LAYER_EFO"]`);
  if (!layer) return;
  const measured = [...layer.children].map((el) => {
    const r = el.getBoundingClientRect();
    return { el, area: r.width * r.height };
  });
  measured.sort((a, b) => b.area - a.area);
  for (const { el } of measured) layer.appendChild(el);
}

// The structure under a pointer event, found by walking up from the target.
export function keyOfTarget(target) {
  for (let n = target; n && n.nodeType === 1; n = n.parentNode) {
    if (n.__key) return n.__key;
  }
  return null;
}
