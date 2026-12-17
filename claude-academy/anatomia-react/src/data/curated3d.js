// Registry for the text of the 3D structures. The key of each structure is the
// same one used by tools/curated-groups.mjs to group the meshes. The text values
// stay in Brazilian Portuguese because they are shown to users.
//
// Names follow the Terminologia Anatômica (Latin) with the usual Portuguese
// names. Nerve levels and arteries are the ones given by standard anatomy
// textbooks (Moore, Gray's). Values are educational, not clinical guidance.

export const REGIONS_3D = [
  { id: "hip", name: "Quadril e glúteos" },
  { id: "thigh_front", name: "Coxa: compartimento anterior" },
  { id: "thigh_medial", name: "Coxa: compartimento medial" },
  { id: "thigh_back", name: "Coxa: compartimento posterior" },
  { id: "leg_front", name: "Perna: compartimento anterior" },
  { id: "leg_lateral", name: "Perna: compartimento lateral" },
  { id: "leg_back", name: "Perna: compartimento posterior" },
  { id: "foot", name: "Pé" },
  { id: "trunk", name: "Tronco" },
  { id: "shoulder", name: "Cintura escapular" },
  { id: "arm", name: "Braço" },
  { id: "forearm", name: "Antebraço e mão" },
  { id: "neck", name: "Pescoço" },
  { id: "head", name: "Cabeça" },
  { id: "bones", name: "Ossos" },
];

export const CURATED_3D = {};

// Muscle: origin, insertion, nerve and artery become the "Dados" rows.
export function muscle3d(key, region, namePt, nameTa, nameEn, c) {
  CURATED_3D[key] = { key, type: "muscle", region, namePt, nameTa, nameEn, ...c };
}

// Bone: "facts" are free [label, value] rows.
export function bone3d(key, namePt, nameTa, nameEn, c) {
  CURATED_3D[key] = { key, type: "bone", region: "bones", namePt, nameTa, nameEn, ...c };
}

