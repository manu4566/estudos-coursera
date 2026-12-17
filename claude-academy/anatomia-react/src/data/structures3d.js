// All the 3D text we wrote, in one place: the lower limb, then the rest of the
// body. Importing this file loads every entry and applies the groups and
// search words below.

import { CURATED_3D, REGIONS_3D } from "./curated3d.js";
import "./structures3dLeg.js";
import "./structures3dBody.js";

export { CURATED_3D, REGIONS_3D };

/* =====================================================================
   FUNCTIONAL GROUPS AND SEARCH TERMS
   The model has each muscle separately, but people look for the group
   name ("quadríceps"), so the group is shown in the data tab and searched.
   ===================================================================== */

export const GROUPS_3D = [
  ["Quadríceps femoral", ["rectus_femoris", "vastus_lateralis", "vastus_medialis", "vastus_intermedius"]],
  ["Isquiotibiais", ["biceps_femoris", "semitendinosus", "semimembranosus"]],
  ["Adutores da coxa", ["adductor_longus", "adductor_brevis", "adductor_magnus", "gracilis", "pectineus"]],
  ["Glúteos", ["gluteus_maximus", "gluteus_medius", "gluteus_minimus"]],
  ["Rotadores laterais curtos do quadril", ["piriformis", "gemellus_superior", "gemellus_inferior", "obturator_internus", "obturator_externus", "quadratus_femoris"]],
  ["Iliopsoas", ["iliacus", "psoas_major"]],
  ["Tríceps sural", ["gastrocnemius", "soleus"]],
  ["Fibulares", ["fibularis_longus", "fibularis_brevis", "fibularis_tertius"]],
  ["Manguito rotador", ["supraspinatus", "infraspinatus", "teres_minor", "subscapularis"]],
  ["Músculos do ombro", ["deltoid", "trapezius", "rhomboid_major", "rhomboid_minor", "levator_scapulae", "teres_major", "serratus_anterior"]],
  ["Flexores do cotovelo", ["biceps_brachii", "brachialis", "brachioradialis", "coracobrachialis"]],
  ["Flexores do punho", ["flexor_carpi_radialis", "flexor_carpi_ulnaris", "palmaris_longus"]],
  ["Músculos do peitoral", ["pectoralis_major", "pectoralis_minor"]],
];

// Extra words people may type; used only by the search.
const SEARCH_TERMS_3D = {
  gluteus_maximus: "nádega bumbum",
  sartorius: "pata de ganso",
  gracilis: "pata de ganso virilha",
  semitendinosus: "pata de ganso",
  gastrocnemius: "panturrilha batata da perna gêmeos tendão de aquiles",
  soleus: "panturrilha tendão de aquiles",
  plantaris: "panturrilha tendão de aquiles",
  adductor_longus: "virilha",
  adductor_brevis: "virilha",
  pectineus: "virilha",
  patella: "rótula",
  calcaneus: "calcanhar",
  talus: "astrágalo tornozelo",
  tarsals_other: "navicular cuboide cuneiforme",
  tensor_fasciae_latae: "tfl trato iliotibial",
  hip_bone: "pelve bacia ílio ísquio púbis coxal",
  sacrum: "pelve bacia",
  toe_phalanges: "dedos",
  sesamoids_foot: "sesamóides",
  trapezius: "pescoço ombro cervical",
  deltoid: "ombro deltóide",
  pectoralis_major: "peito peitoral tórax",
  pectoralis_minor: "peito peitoral tórax",
  serratus_anterior: "serrátil costelas escápula alada",
  levator_scapulae: "pescoço torcicolo",
  supraspinatus: "ombro supra espinhal",
  infraspinatus: "ombro infra espinhal",
  subscapularis: "ombro sub escapular",
  biceps_brachii: "bíceps braço",
  triceps_brachii: "tríceps braço",
  brachioradialis: "braquiorradial antebraço",
  flexor_carpi_radialis: "antebraço punho",
  flexor_carpi_ulnaris: "antebraço punho",
  palmaris_longus: "antebraço punho",
  extensor_carpi_radialis_longus: "antebraço punho epicondilite",
  sternocleidomastoid: "esternocleidomastoideo ecm pescoço torcicolo",
  scalenes: "pescoço escaleno",
  external_oblique: "abdome abdominal oblíquo",
  intercostal_muscles: "costelas respiração tórax",
  sternum: "peito tórax manúbrio xifoide",
  ribs: "tórax caixa torácica",
  costal_cartilages: "tórax costelas",
  cervical_vertebrae: "coluna pescoço atlas áxis",
  thoracic_vertebrae: "coluna dorso",
  lumbar_vertebrae: "coluna lombar costas",
  clavicle: "clavícula ombro",
  scapula: "omoplata ombro",
  humerus: "úmero braço",
  radius: "rádio antebraço",
  ulna: "ulna cúbito antebraço",
  carpals: "punho escafoide semilunar mão",
  metacarpals: "mão",
  hand_phalanges: "dedos mão",
  frontal_bone: "crânio fronte",
  parietal_bone: "crânio",
  occipital_bone: "crânio nuca",
  temporal_bone: "crânio ouvido",
  sphenoid_bone: "crânio base",
  mandible: "mandíbula queixo maxilar inferior",
  maxilla: "maxilar superior face",
  zygomatic_bone: "maçã do rosto bochecha",
};

for (const [label, keys] of GROUPS_3D) {
  for (const k of keys) CURATED_3D[k].group = label;
}
for (const [k, terms] of Object.entries(SEARCH_TERMS_3D)) CURATED_3D[k].searchTerms = terms;

