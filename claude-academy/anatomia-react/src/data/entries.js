// Turns any structure (2D, 3D with text, 3D without text) into one common
// shape, so a single panel component can show all of them.
//
// Entry:
//   id, namePt, subtitle
//   tag: { label, color }            small label above the name
//   summary, terms[]                 "Resumo" tab
//   actionTitle, action[]            "Função" tab
//   clinical[]                       "Clínica" tab
//   rows: [[label, value]]           "Dados" tab
//   actions: [{ id, label, ... }]    buttons under the summary

import { STRUCTURES_2D, SYSTEMS_2D } from './structures2d.js';
import { REGIONS_3D } from './structures3d.js';
import { SYSTEMS_3D } from './systems3d.js';

const TYPE_LABEL = { muscle: 'Músculo', bone: 'Osso' };

export function entryFrom2D(uberonId, catalog) {
  const s = STRUCTURES_2D[uberonId];
  if (!s) return null;
  const system = SYSTEMS_2D[s.system];
  const actions = [];
  if (s.openView) {
    actions.push({ id: 'open-view', view: s.openView, label: s.openView === 'brain' ? 'Abrir a vista do encéfalo' : 'Abrir a vista do corpo' });
  }
  const ids3d = catalog?.idsByUberon.get(uberonId);
  if (ids3d?.length) actions.push({ id: 'open-3d', ids: ids3d, label: 'Ver em 3D' });

  return {
    id: s.id,
    namePt: s.namePt,
    subtitle: s.nameEn,
    tag: { label: system.name, color: system.color },
    summary: s.summary,
    terms: s.terms ?? [],
    actionTitle: 'Como funciona',
    action: s.howItWorks ?? [],
    clinical: s.clinical ?? [],
    rows: [
      ...(s.data ?? []),
      ['Sistema', system.name],
      ['Nome em inglês', s.nameEn],
      ['Identificador', s.id.replace('UBERON_', 'UBERON:')],
    ],
    actions,
  };
}

export function entryFrom3D(structure) {
  const system = SYSTEMS_3D[structure.system];
  const sideRow = structure.sideLabel ? [['Lado', structure.sideLabel]] : [];
  const actions = [];
  if (structure.uberon) actions.push({ id: 'open-2d', uberon: structure.uberon, label: 'Ver no 2D' });
  const title = structure.title;

  const curated = structure.curated;
  if (curated) {
    const region = REGIONS_3D.find((r) => r.id === curated.region)?.name;
    const rows =
      curated.type === 'muscle'
        ? [
            ['Origem', curated.origin],
            ['Inserção', curated.insertion],
            ['Inervação', curated.nerve],
            ['Irrigação', curated.artery],
          ]
        : [...curated.facts];
    if (curated.group) rows.push(['Grupo muscular', curated.group]);
    if (region) rows.push(['Região', region]);
    rows.push(...sideRow, ['Nome anatômico', curated.nameTa], ['Nome em inglês', curated.nameEn]);

    return {
      id: structure.id,
      namePt: title,
      subtitle: `${curated.nameTa} · ${curated.nameEn}`,
      tag: { label: `${TYPE_LABEL[curated.type]} · ${system.name}`, color: system.color },
      summary: curated.summary,
      terms: [],
      actionTitle: curated.type === 'bone' ? 'Para que serve' : 'Ações',
      action: curated.action,
      clinical: curated.clinical,
      rows,
      actions,
    };
  }

  // No 3D text, but the 2D atlas may have text for the same thing.
  const linked = structure.uberon ? STRUCTURES_2D[structure.uberon] : null;
  if (linked) {
    return {
      id: structure.id,
      namePt: title === structure.label ? linked.namePt : `${linked.namePt} · ${structure.label}`,
      subtitle: structure.nameEn,
      tag: { label: system.name, color: system.color },
      summary: linked.summary,
      terms: linked.terms ?? [],
      actionTitle: 'Como funciona',
      action: linked.howItWorks ?? [],
      clinical: linked.clinical ?? [],
      rows: [...(linked.data ?? []), ['Sistema', system.name], ...sideRow, ['Nome em inglês', structure.nameEn], ['Identificador no modelo', structure.fma]],
      actions,
      note: `Texto do atlas 2D sobre "${linked.namePt}". A peça selecionada no 3D é: ${structure.nameEn}.`,
    };
  }

  // Nothing written for it yet: say so, with the facts we do have.
  return {
    id: structure.id,
    namePt: title,
    subtitle: 'Nome em inglês, como vem do modelo',
    tag: { label: system.name, color: system.color },
    summary: `Esta peça faz parte do modelo BodyParts3D (${system.name.toLowerCase()}). Ainda não escrevi um texto de estudo para ela, e o nome continua em inglês.`,
    terms: [],
    actionTitle: 'Função',
    action: [],
    clinical: [],
    rows: [
      ['Sistema', system.name],
      ...sideRow,
      ['Nome em inglês', structure.nameEn],
      ['Identificador no modelo', structure.fma],
      ['Malhas', String(structure.meshes.length)],
    ],
    actions,
    placeholder: true,
  };
}
