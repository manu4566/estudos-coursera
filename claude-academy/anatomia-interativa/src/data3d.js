// Content for the 3D view (left lower limb). The key of each structure is the
// same one used by tools/extract-3d.js to group the meshes. The text values
// stay in Brazilian Portuguese because they are shown to users.
//
// Names follow the Terminologia Anatômica (Latin) with the usual Portuguese
// names. Nerve levels and arteries are the ones given by standard anatomy
// textbooks (Moore, Gray's). Values are educational, not clinical guidance.

const REGIONS_3D = [
  { id: "hip", name: "Quadril e glúteos" },
  { id: "thigh_front", name: "Coxa: compartimento anterior" },
  { id: "thigh_medial", name: "Coxa: compartimento medial" },
  { id: "thigh_back", name: "Coxa: compartimento posterior" },
  { id: "leg_front", name: "Perna: compartimento anterior" },
  { id: "leg_lateral", name: "Perna: compartimento lateral" },
  { id: "leg_back", name: "Perna: compartimento posterior" },
  { id: "foot", name: "Pé" },
  { id: "bones", name: "Ossos" },
];

const STRUCTURES_3D = {};

// Muscle: origin, insertion, nerve and artery become the "Dados" rows.
function muscle3d(key, region, namePt, nameTa, nameEn, c) {
  STRUCTURES_3D[key] = { key, type: "muscle", region, namePt, nameTa, nameEn, ...c };
}

// Bone: "facts" are free [label, value] rows.
function bone3d(key, namePt, nameTa, nameEn, c) {
  STRUCTURES_3D[key] = { key, type: "bone", region: "bones", namePt, nameTa, nameEn, ...c };
}

/* =====================================================================
   HIP AND GLUTEAL REGION
   ===================================================================== */

muscle3d("gluteus_maximus", "hip", "Músculo glúteo máximo", "Musculus gluteus maximus", "Gluteus maximus", {
  summary: "O maior e mais superficial dos músculos glúteos, e um dos mais volumosos do corpo. Dá o contorno da nádega e é essencial para levantar de uma cadeira, subir escadas e correr.",
  action: [
    "Estende o quadril, sobretudo quando o movimento é contra resistência: levantar da posição sentada, subir escadas, correr e saltar.",
    "Faz rotação lateral do quadril.",
    "Mantém o tronco ereto sobre a pelve e fixa o joelho em extensão pelo trato iliotibial.",
  ],
  clinical: [
    "Lesão do nervo glúteo inferior (por exemplo, em cirurgia do quadril) causa fraqueza para levantar da cadeira e subir escadas, com o tronco lançado para trás na marcha.",
    "Injeções intramusculares na região glútea devem ser feitas no quadrante superolateral ou na região ventroglútea, para ficar longe do nervo isquiático.",
  ],
  origin: "Face glútea do ílio (atrás da linha glútea posterior), face posterior do sacro e do cóccix e ligamento sacrotuberal.",
  insertion: "Trato iliotibial e tuberosidade glútea do fêmur.",
  nerve: "Nervo glúteo inferior (L5–S2).",
  artery: "Artérias glútea inferior e glútea superior.",
});

muscle3d("gluteus_medius", "hip", "Músculo glúteo médio", "Musculus gluteus medius", "Gluteus medius", {
  summary: "Músculo em leque, em parte coberto pelo glúteo máximo. É o principal estabilizador lateral da pelve na marcha.",
  action: [
    "Abduz o quadril.",
    "As fibras anteriores fazem rotação medial.",
    "Na fase de apoio de uma perna só, impede que a pelve caia para o lado da perna que está no ar.",
  ],
  clinical: [
    "Sinal de Trendelenburg: ao ficar apoiado numa perna, a pelve cai do lado oposto quando o glúteo médio (ou o nervo glúteo superior) está comprometido. Na marcha, aparece como claudicação com balanço do tronco.",
    "Tendinopatia dos glúteos médio e mínimo é uma causa frequente de dor na face lateral do quadril (síndrome dolorosa do trocanter maior).",
    "A região ventroglútea, sobre este músculo, é um local seguro para injeção intramuscular.",
  ],
  origin: "Face glútea do ílio, entre as linhas glúteas anterior e posterior.",
  insertion: "Face lateral do trocanter maior do fêmur.",
  nerve: "Nervo glúteo superior (L4–S1).",
  artery: "Artéria glútea superior.",
});

muscle3d("gluteus_minimus", "hip", "Músculo glúteo mínimo", "Musculus gluteus minimus", "Gluteus minimus", {
  summary: "O menor e mais profundo dos glúteos, logo abaixo do glúteo médio. Trabalha em conjunto com ele.",
  action: [
    "Abduz o quadril e faz rotação medial.",
    "Estabiliza a pelve durante a marcha, junto com o glúteo médio.",
  ],
  clinical: [
    "Costuma ser acometido junto com o glúteo médio na tendinopatia glútea, com dor ao deitar sobre o lado afetado.",
  ],
  origin: "Face glútea do ílio, entre as linhas glúteas anterior e inferior.",
  insertion: "Face anterior do trocanter maior do fêmur.",
  nerve: "Nervo glúteo superior (L4–S1).",
  artery: "Artéria glútea superior.",
});

muscle3d("piriformis", "hip", "Músculo piriforme", "Musculus piriformis", "Piriformis", {
  summary: "Músculo em forma de pera que sai da pelve pelo forame isquiático maior. É um ponto de referência para as estruturas da região glútea profunda.",
  action: [
    "Faz rotação lateral do quadril estendido.",
    "Com o quadril fletido, abduz o quadril.",
    "Ajuda a manter a cabeça do fêmur no acetábulo.",
  ],
  clinical: [
    "Síndrome do piriforme: o músculo pode irritar ou comprimir o nervo isquiático e causar dor glútea que desce pela coxa. É um diagnóstico de exclusão e por vezes confundido com a ciática de origem lombar.",
    "As estruturas que saem do forame isquiático maior são descritas em relação a ele: acima passam os vasos e o nervo glúteos superiores; abaixo, o nervo isquiático, o nervo glúteo inferior e os vasos pudendos internos.",
  ],
  origin: "Face anterior do sacro, entre os forames sacrais anteriores (S2–S4).",
  insertion: "Borda superior do trocanter maior do fêmur.",
  nerve: "Ramos ventrais de S1–S2.",
  artery: "Artérias glútea superior e glútea inferior.",
});

muscle3d("gemellus_superior", "hip", "Músculo gêmeo superior", "Musculus gemellus superior", "Gemellus superior", {
  summary: "Pequeno músculo que acompanha a borda superior do tendão do obturador interno. Faz parte dos rotadores laterais profundos do quadril.",
  action: ["Faz rotação lateral do quadril estendido e ajuda a estabilizar a articulação do quadril."],
  clinical: ["Raramente é lesado de forma isolada. Entra no raciocínio sobre dor glútea profunda, junto com o piriforme e o obturador interno."],
  origin: "Espinha isquiática.",
  insertion: "Face medial do trocanter maior, junto com o tendão do obturador interno.",
  nerve: "Nervo para o obturador interno (L5–S1).",
  artery: "Artéria glútea inferior.",
});

muscle3d("gemellus_inferior", "hip", "Músculo gêmeo inferior", "Musculus gemellus inferior", "Gemellus inferior", {
  summary: "Pequeno músculo que acompanha a borda inferior do tendão do obturador interno.",
  action: ["Faz rotação lateral do quadril estendido e ajuda a estabilizar a articulação do quadril."],
  clinical: ["Junto com o gêmeo superior, o obturador interno e o piriforme, forma o grupo dos rotadores laterais curtos, que estabilizam a cabeça do fêmur."],
  origin: "Túber isquiático.",
  insertion: "Face medial do trocanter maior, junto com o tendão do obturador interno.",
  nerve: "Nervo para o quadrado femoral (L4–S1).",
  artery: "Artéria glútea inferior.",
});

muscle3d("obturator_internus", "hip", "Músculo obturador interno", "Musculus obturator internus", "Obturator internus", {
  summary: "Nasce dentro da pelve, na face interna do forame obturado, e sai pelo forame isquiático menor, fazendo uma curva em torno do ísquio.",
  action: [
    "Faz rotação lateral do quadril estendido.",
    "Com o quadril fletido, abduz o quadril.",
  ],
  clinical: ["Seu tendão contorna a incisura isquiática menor. Participa do assoalho pélvico lateral e é um ponto de referência em cirurgia do quadril."],
  origin: "Face interna da membrana obturadora e margem do forame obturado.",
  insertion: "Face medial do trocanter maior do fêmur.",
  nerve: "Nervo para o obturador interno (L5–S1).",
  artery: "Artérias obturatória, glútea inferior e pudenda interna (ramos).",
});

muscle3d("obturator_externus", "hip", "Músculo obturador externo", "Musculus obturator externus", "Obturator externus", {
  summary: "Cobre a face externa do forame obturado e passa por baixo do colo do fêmur, onde atua como estabilizador da cabeça femoral.",
  action: [
    "Faz rotação lateral do quadril.",
    "Estabiliza a cabeça do fêmur no acetábulo.",
  ],
  clinical: ["É inervado pelo nervo obturatório. Em lesões desse nervo, a adução e a estabilidade do quadril ficam prejudicadas."],
  origin: "Face externa da membrana obturadora e dos ramos do púbis e do ísquio.",
  insertion: "Fossa trocantérica do fêmur.",
  nerve: "Nervo obturatório, ramo posterior (L3–L4).",
  artery: "Artérias obturatória e circunflexa femoral medial.",
});

muscle3d("quadratus_femoris", "hip", "Músculo quadrado femoral", "Musculus quadratus femoris", "Quadratus femoris", {
  summary: "Músculo retangular e achatado, na parte inferior da região glútea profunda.",
  action: [
    "Faz rotação lateral do quadril.",
    "Auxilia na adução e na estabilidade da articulação do quadril.",
  ],
  clinical: ["O nervo isquiático desce sobre a face posterior deste músculo, que serve de referência em acessos cirúrgicos posteriores ao quadril."],
  origin: "Borda lateral do túber isquiático.",
  insertion: "Crista intertrocantérica do fêmur (tubérculo quadrado).",
  nerve: "Nervo para o quadrado femoral (L4–S1).",
  artery: "Artéria circunflexa femoral medial.",
});

muscle3d("iliacus", "hip", "Músculo ilíaco", "Musculus iliacus", "Iliacus", {
  summary: "Cobre a fossa ilíaca, na face interna da pelve, e se une ao psoas maior para formar o músculo iliopsoas, o principal flexor do quadril.",
  action: [
    "Flexiona o quadril, em conjunto com o psoas maior.",
    "Estabiliza o quadril e a pelve na posição em pé.",
  ],
  clinical: [
    "O iliopsoas encurtado, comum em quem passa muito tempo sentado, limita a extensão do quadril (teste de Thomas) e pode contribuir para o aumento da lordose lombar.",
    "Hematomas do ilíaco, por exemplo em pacientes anticoagulados, podem comprimir o nervo femoral e causar fraqueza do quadríceps.",
  ],
  origin: "Fossa ilíaca, asa do sacro e ligamentos sacroilíacos anteriores.",
  insertion: "Trocanter menor do fêmur, pelo tendão do iliopsoas.",
  nerve: "Nervo femoral (L2–L4).",
  artery: "Artérias ilíaca circunflexa profunda e iliolombar.",
});

muscle3d("psoas_major", "hip", "Músculo psoas maior", "Musculus psoas major", "Psoas major", {
  summary: "Músculo longo que liga a coluna lombar ao fêmur, passando por trás do ligamento inguinal. É o único músculo que conecta diretamente a coluna ao membro inferior.",
  action: [
    "Flexiona o quadril, junto com o ilíaco.",
    "Flexiona lateralmente a coluna lombar quando contrai de um lado só.",
  ],
  clinical: [
    "Abscesso do psoas, por infecção que se estende de vértebras ou do abdome, causa dor lombar, febre e flexão antálgica do quadril.",
    "Sinal do psoas: dor ao estender passivamente o quadril, que pode acompanhar apendicite retrocecal.",
  ],
  origin: "Corpos vertebrais de T12 a L4 com os discos intervertebrais, e processos transversos de L1 a L5.",
  insertion: "Trocanter menor do fêmur, pelo tendão do iliopsoas.",
  nerve: "Ramos ventrais de L1–L3 (plexo lombar).",
  artery: "Ramos lombares e artéria iliolombar.",
});

muscle3d("tensor_fasciae_latae", "hip", "Músculo tensor da fáscia lata", "Musculus tensor fasciae latae", "Tensor fasciae latae", {
  summary: "Pequeno músculo na face lateral do quadril que tensiona o trato iliotibial, uma faixa de fáscia que desce até o joelho.",
  action: [
    "Flexiona, abduz e faz rotação medial do quadril.",
    "Tensiona o trato iliotibial e ajuda a estabilizar o joelho em extensão.",
  ],
  clinical: ["A síndrome do trato iliotibial, comum em corredores, causa dor na face lateral do joelho por atrito do trato sobre o côndilo lateral do fêmur."],
  origin: "Espinha ilíaca anterossuperior e parte anterior da crista ilíaca.",
  insertion: "Trato iliotibial, que se fixa no tubérculo de Gerdy, no côndilo lateral da tíbia.",
  nerve: "Nervo glúteo superior (L4–S1).",
  artery: "Ramo ascendente da artéria circunflexa femoral lateral.",
});

/* =====================================================================
   THIGH
   ===================================================================== */

muscle3d("sartorius", "thigh_front", "Músculo sartório", "Musculus sartorius", "Sartorius", {
  summary: "O músculo mais longo do corpo humano. Cruza a coxa em diagonal, da face lateral do quadril à face medial do joelho. O nome vem do latim sartor, alfaiate, pela posição de sentar com as pernas cruzadas.",
  action: [
    "Flexiona, abduz e faz rotação lateral do quadril.",
    "Flexiona o joelho e faz rotação medial da perna fletida.",
    "Combinados, esses movimentos levam o pé ao joelho oposto (posição de alfaiate).",
  ],
  clinical: [
    "Forma o limite lateral do trígono femoral e o teto do canal dos adutores, por onde passam a artéria e a veia femorais.",
    "Seu tendão compõe a pata de ganso, junto com o grácil e o semitendíneo. A bursite anserina causa dor na face medial do joelho.",
  ],
  origin: "Espinha ilíaca anterossuperior.",
  insertion: "Parte superior da face medial da tíbia (pata de ganso).",
  nerve: "Nervo femoral (L2–L3).",
  artery: "Ramos musculares da artéria femoral.",
});

muscle3d("rectus_femoris", "thigh_front", "Músculo reto femoral", "Musculus rectus femoris", "Rectus femoris", {
  summary: "Um dos quatro componentes do quadríceps femoral e o único que cruza duas articulações, o quadril e o joelho.",
  action: [
    "Estende o joelho, junto com os vastos.",
    "Flexiona o quadril.",
    "É muito solicitado em chutes e ao subir escadas.",
  ],
  clinical: [
    "Distensões e rupturas são comuns em esportes com chute e arrancada.",
    "O reflexo patelar (L3–L4) testa o nervo femoral e o quadríceps.",
    "Fraqueza do quadríceps costuma aparecer como dificuldade para subir escadas e levantar de cadeiras baixas.",
  ],
  origin: "Espinha ilíaca anteroinferior (cabeça reta) e sulco acima do acetábulo (cabeça refletida).",
  insertion: "Base da patela, pelo tendão do quadríceps. Continua como ligamento da patela até a tuberosidade da tíbia.",
  nerve: "Nervo femoral (L2–L4).",
  artery: "Artéria circunflexa femoral lateral (ramos) e artéria femoral profunda.",
});

muscle3d("vastus_lateralis", "thigh_front", "Músculo vasto lateral", "Musculus vastus lateralis", "Vastus lateralis", {
  summary: "O maior componente do quadríceps femoral, na face lateral da coxa.",
  action: ["Estende o joelho.", "Tende a puxar a patela lateralmente, contrabalançado pelo vasto medial."],
  clinical: [
    "É o local preferido para injeção intramuscular em lactentes, pela massa muscular maior que a das nádegas nessa idade.",
    "Desequilíbrio entre o vasto lateral e o vasto medial contribui para a dor femoropatelar.",
  ],
  origin: "Trocanter maior e lábio lateral da linha áspera do fêmur.",
  insertion: "Tendão do quadríceps, na base da patela, e ligamento da patela.",
  nerve: "Nervo femoral (L2–L4).",
  artery: "Artéria circunflexa femoral lateral (ramo descendente).",
});

muscle3d("vastus_medialis", "thigh_front", "Músculo vasto medial", "Musculus vastus medialis", "Vastus medialis", {
  summary: "Componente medial do quadríceps. Suas fibras inferiores, mais oblíquas, descem bem baixo na face medial do joelho.",
  action: [
    "Estende o joelho, sobretudo nos graus finais.",
    "As fibras oblíquas estabilizam a patela, impedindo que ela se desloque para o lado de fora.",
  ],
  clinical: [
    "É o primeiro a atrofiar em lesões e derrames do joelho. Seu fortalecimento é parte central da reabilitação da síndrome femoropatelar e após lesões ligamentares.",
    "Luxações da patela quase sempre ocorrem para lateral.",
  ],
  origin: "Linha intertrocantérica e lábio medial da linha áspera do fêmur.",
  insertion: "Tendão do quadríceps, na face medial da base da patela.",
  nerve: "Nervo femoral (L2–L4).",
  artery: "Artéria femoral e artéria femoral profunda (ramos).",
});

muscle3d("vastus_intermedius", "thigh_front", "Músculo vasto intermédio", "Musculus vastus intermedius", "Vastus intermedius", {
  summary: "Componente profundo do quadríceps, sob o reto femoral, colado à face anterior do fêmur.",
  action: ["Estende o joelho."],
  clinical: ["É o músculo mais profundo do quadríceps e fica entre os outros três e o osso. Contusões fortes na coxa podem causar miosite ossificante nessa região."],
  origin: "Faces anterior e lateral do corpo do fêmur.",
  insertion: "Tendão do quadríceps, na base da patela.",
  nerve: "Nervo femoral (L2–L4).",
  artery: "Artéria circunflexa femoral lateral e artéria femoral profunda.",
});

muscle3d("biceps_femoris", "thigh_back", "Músculo bíceps femoral", "Musculus biceps femoris", "Biceps femoris", {
  summary: "Músculo posterior da coxa, com duas cabeças: a longa, que nasce no ísquio, e a curta, que nasce no fêmur. É o componente lateral dos isquiotibiais.",
  action: [
    "Flexiona o joelho.",
    "A cabeça longa estende o quadril.",
    "Faz rotação lateral da perna quando o joelho está fletido.",
  ],
  clinical: [
    "Distensão dos isquiotibiais é uma das lesões mais comuns em corredores e jogadores de futebol, em geral na junção musculotendínea da cabeça longa.",
    "Seu tendão é palpável na face lateral posterior do joelho. O nervo fibular comum corre rente a ele e passa pelo pescoço da fíbula.",
  ],
  origin: "Cabeça longa: túber isquiático. Cabeça curta: lábio lateral da linha áspera do fêmur.",
  insertion: "Cabeça da fíbula.",
  nerve: "Cabeça longa: nervo tibial. Cabeça curta: nervo fibular comum (ambos do isquiático, L5–S2).",
  artery: "Ramos perfurantes da artéria femoral profunda.",
});

muscle3d("semitendinosus", "thigh_back", "Músculo semitendíneo", "Musculus semitendinosus", "Semitendinosus", {
  summary: "Músculo posterior e medial da coxa. Seu tendão é longo e fino, e por isso o nome.",
  action: [
    "Flexiona o joelho.",
    "Estende o quadril.",
    "Faz rotação medial da perna quando o joelho está fletido.",
  ],
  clinical: [
    "Seu tendão é muito usado como enxerto na reconstrução do ligamento cruzado anterior.",
    "Compõe a pata de ganso, com o sartório e o grácil.",
  ],
  origin: "Túber isquiático.",
  insertion: "Parte superior da face medial da tíbia (pata de ganso).",
  nerve: "Nervo tibial, parte do isquiático (L5–S2).",
  artery: "Ramos perfurantes da artéria femoral profunda.",
});

muscle3d("semimembranosus", "thigh_back", "Músculo semimembranáceo", "Musculus semimembranosus", "Semimembranosus", {
  summary: "Músculo posterior e medial da coxa, profundo ao semitendíneo. Tem um tendão de origem achatado, em forma de membrana.",
  action: [
    "Flexiona o joelho.",
    "Estende o quadril.",
    "Faz rotação medial da perna fletida e tensiona a cápsula posterior do joelho.",
  ],
  clinical: ["O cisto de Baker (cisto poplíteo) surge da bursa entre o semimembranáceo e o gastrocnêmio medial, em geral ligada à articulação do joelho."],
  origin: "Túber isquiático.",
  insertion: "Parte posterior do côndilo medial da tíbia, com expansão para o ligamento poplíteo oblíquo.",
  nerve: "Nervo tibial, parte do isquiático (L5–S2).",
  artery: "Ramos perfurantes da artéria femoral profunda.",
});

muscle3d("gracilis", "thigh_medial", "Músculo grácil", "Musculus gracilis", "Gracilis", {
  summary: "Músculo longo e fino da face medial da coxa. É o único dos adutores que cruza também o joelho.",
  action: [
    "Aduz o quadril.",
    "Flexiona o joelho e faz rotação medial da perna fletida.",
  ],
  clinical: [
    "Distensões de adutores (a chamada \"lesão de virilha\") são comuns no futebol e no hóquei.",
    "Seu tendão compõe a pata de ganso e também é usado como enxerto em cirurgias de joelho.",
  ],
  origin: "Corpo e ramo inferior do púbis.",
  insertion: "Parte superior da face medial da tíbia (pata de ganso).",
  nerve: "Nervo obturatório, ramo anterior (L2–L3).",
  artery: "Artéria femoral profunda e artéria obturatória (ramos).",
});

muscle3d("pectineus", "thigh_medial", "Músculo pectíneo", "Musculus pectineus", "Pectineus", {
  summary: "Músculo plano e quadrangular na parte superior da coxa. Forma parte do assoalho do trígono femoral.",
  action: ["Flexiona e aduz o quadril."],
  clinical: [
    "O trígono femoral é limitado pelo ligamento inguinal, pelo sartório e pelo adutor longo. Contém, de lateral para medial, o nervo, a artéria e a veia femorais. É a região usada para palpar o pulso femoral e puncionar a veia femoral.",
    "Tem inervação dupla em muitas pessoas: o nervo femoral e, às vezes, o obturatório.",
  ],
  origin: "Linha pectínea do púbis.",
  insertion: "Linha pectínea do fêmur, abaixo do trocanter menor.",
  nerve: "Nervo femoral (L2–L3), às vezes com contribuição do nervo obturatório.",
  artery: "Artéria circunflexa femoral medial e artéria obturatória.",
});

muscle3d("adductor_longus", "thigh_medial", "Músculo adutor longo", "Musculus adductor longus", "Adductor longus", {
  summary: "Músculo triangular e superficial do grupo adutor. Seu tendão proximal é palpável na virilha e forma o limite medial do trígono femoral.",
  action: ["Aduz o quadril.", "Auxilia na flexão do quadril."],
  clinical: ["É o adutor mais acometido nas distensões da virilha em atletas. A dor aparece ao aduzir a coxa contra resistência."],
  origin: "Corpo do púbis, abaixo da crista púbica.",
  insertion: "Terço médio do lábio medial da linha áspera do fêmur.",
  nerve: "Nervo obturatório, ramo anterior (L2–L4).",
  artery: "Artéria femoral profunda (ramos perfurantes).",
});

muscle3d("adductor_brevis", "thigh_medial", "Músculo adutor curto", "Musculus adductor brevis", "Adductor brevis", {
  summary: "Músculo triangular, situado sob o pectíneo e o adutor longo.",
  action: ["Aduz o quadril.", "Auxilia na flexão do quadril."],
  clinical: ["O ramo anterior do nervo obturatório desce entre o adutor longo e o adutor curto, e o ramo posterior, entre o adutor curto e o adutor magno."],
  origin: "Corpo e ramo inferior do púbis.",
  insertion: "Linha pectínea e parte proximal da linha áspera do fêmur.",
  nerve: "Nervo obturatório (L2–L4).",
  artery: "Artéria femoral profunda e artéria obturatória.",
});

muscle3d("adductor_magnus", "thigh_medial", "Músculo adutor magno", "Musculus adductor magnus", "Adductor magnus", {
  summary: "O maior dos adutores, com duas partes de função diferente: a adutora, na frente, e a isquiocondilar, atrás, que se comporta como um isquiotibial. A malha mostrada inclui a porção também descrita como adutor mínimo.",
  action: [
    "A parte adutora aduz o quadril.",
    "A parte isquiocondilar estende o quadril, ajudando o glúteo máximo e os isquiotibiais.",
  ],
  clinical: ["Entre as duas partes, junto ao fêmur, fica o hiato dos adutores: a artéria e a veia femorais passam por ele e chegam à fossa poplítea, onde passam a se chamar poplíteas."],
  origin: "Ramo inferior do púbis, ramo do ísquio e túber isquiático.",
  insertion: "Linha áspera do fêmur (parte adutora) e tubérculo do adutor (parte isquiocondilar).",
  nerve: "Parte adutora: nervo obturatório (L2–L4). Parte isquiocondilar: nervo tibial (L4–S1).",
  artery: "Ramos perfurantes da artéria femoral profunda e artéria obturatória.",
});

/* =====================================================================
   LEG
   ===================================================================== */

muscle3d("tibialis_anterior", "leg_front", "Músculo tibial anterior", "Musculus tibialis anterior", "Tibialis anterior", {
  summary: "O músculo da face anterior da perna, ao lado da crista da tíbia. Seu tendão é visível e palpável na frente do tornozelo quando se levanta o pé.",
  action: [
    "Faz dorsiflexão do pé.",
    "Faz inversão do pé.",
    "Controla a descida do pé ao chão no início do apoio da marcha e sustenta o arco medial.",
  ],
  clinical: [
    "Pé caído: lesão do nervo fibular comum ou do fibular profundo impede a dorsiflexão. O paciente arrasta a ponta do pé ou eleva muito o joelho ao andar (marcha escarvante).",
    "A síndrome compartimental do compartimento anterior da perna é uma emergência: dor desproporcional, tensão e dor ao esticar passivamente os dedos.",
  ],
  origin: "Côndilo lateral e metade superior da face lateral da tíbia, e membrana interóssea.",
  insertion: "Face medial do cuneiforme medial e base do 1º metatarsal.",
  nerve: "Nervo fibular profundo (L4–L5).",
  artery: "Artéria tibial anterior.",
});

muscle3d("extensor_digitorum_longus", "leg_front", "Músculo extensor longo dos dedos", "Musculus extensor digitorum longus", "Extensor digitorum longus", {
  summary: "Músculo da face anterior da perna, lateral ao tibial anterior. Seu tendão se divide em quatro para os quatro dedos laterais.",
  action: [
    "Estende os quatro dedos laterais.",
    "Auxilia na dorsiflexão do pé.",
  ],
  clinical: ["Participa da síndrome compartimental anterior, junto com o tibial anterior e o extensor longo do hálux."],
  origin: "Côndilo lateral da tíbia, face medial da fíbula e membrana interóssea.",
  insertion: "Falanges média e distal dos dedos 2 a 5, pela expansão extensora.",
  nerve: "Nervo fibular profundo (L5–S1).",
  artery: "Artéria tibial anterior.",
});

muscle3d("extensor_hallucis_longus", "leg_front", "Músculo extensor longo do hálux", "Musculus extensor hallucis longus", "Extensor hallucis longus", {
  summary: "Músculo fino, profundo na parte alta da perna. Seu tendão aparece na frente do tornozelo, entre o tibial anterior e o extensor longo dos dedos.",
  action: [
    "Estende o hálux.",
    "Auxilia na dorsiflexão do pé.",
  ],
  clinical: [
    "Fraqueza na extensão do hálux é um sinal útil para avaliar a raiz L5.",
    "A artéria dorsal do pé, onde se palpa o pulso pedioso, passa logo ao lado do seu tendão.",
  ],
  origin: "Parte média da face medial da fíbula e membrana interóssea.",
  insertion: "Face dorsal da falange distal do hálux.",
  nerve: "Nervo fibular profundo (L5–S1).",
  artery: "Artéria tibial anterior.",
});

muscle3d("fibularis_longus", "leg_lateral", "Músculo fibular longo", "Musculus fibularis longus", "Fibularis longus", {
  summary: "Músculo longo e superficial da face lateral da perna. Seu tendão passa atrás do maléolo lateral, atravessa a planta do pé e chega ao lado medial.",
  action: [
    "Faz eversão do pé.",
    "Auxilia na flexão plantar.",
    "Sustenta os arcos transverso e longitudinal do pé.",
  ],
  clinical: [
    "O nervo fibular comum contorna o pescoço da fíbula logo abaixo da origem deste músculo. Fratura nesse ponto, gesso apertado ou pernas cruzadas por muito tempo podem lesá-lo e causar pé caído.",
    "Entorses de tornozelo por inversão, as mais comuns, podem estirar os tendões fibulares.",
  ],
  origin: "Cabeça e dois terços superiores da face lateral da fíbula.",
  insertion: "Cuneiforme medial e base do 1º metatarsal.",
  nerve: "Nervo fibular superficial (L5–S1).",
  artery: "Artéria fibular.",
});

muscle3d("fibularis_brevis", "leg_lateral", "Músculo fibular curto", "Musculus fibularis brevis", "Fibularis brevis", {
  summary: "Fica profundo ao fibular longo. Seu tendão passa atrás do maléolo lateral e chega à base do 5º metatarsal.",
  action: [
    "Faz eversão do pé.",
    "Auxilia na flexão plantar.",
  ],
  clinical: [
    "A fratura por avulsão da base do 5º metatarsal, causada por entorse em inversão, ocorre pela tração deste tendão.",
    "Tendinopatia e subluxação dos tendões fibulares causam dor atrás do maléolo lateral.",
  ],
  origin: "Dois terços inferiores da face lateral da fíbula.",
  insertion: "Tuberosidade da base do 5º metatarsal.",
  nerve: "Nervo fibular superficial (L5–S1).",
  artery: "Artéria fibular.",
});

muscle3d("fibularis_tertius", "leg_front", "Músculo fibular terceiro", "Musculus fibularis tertius", "Fibularis tertius", {
  summary: "Pequeno músculo da face anterior da perna, que na verdade é uma parte do extensor longo dos dedos. Pode estar ausente em parte das pessoas.",
  action: [
    "Faz dorsiflexão do pé.",
    "Auxilia na eversão do pé.",
  ],
  clinical: ["É exclusivo do ser humano e está relacionado à marcha bípede. Sua ausência não causa déficit funcional."],
  origin: "Terço inferior da face anterior da fíbula.",
  insertion: "Face dorsal da base do 5º metatarsal.",
  nerve: "Nervo fibular profundo (L5–S1).",
  artery: "Artéria tibial anterior.",
});

muscle3d("gastrocnemius", "leg_back", "Músculo gastrocnêmio", "Musculus gastrocnemius", "Gastrocnemius", {
  summary: "O músculo mais superficial da panturrilha, com duas cabeças, medial e lateral, que dão o contorno à \"barriga da perna\". Cruza o joelho e o tornozelo.",
  action: [
    "Faz flexão plantar do pé, de forma rápida e potente: andar, correr, saltar.",
    "Flexiona o joelho.",
  ],
  clinical: [
    "Rompimento do tendão do calcâneo (de Aquiles): dor súbita, \"estalo\" e incapacidade de ficar na ponta do pé. O teste de Thompson (apertar a panturrilha e observar se o pé se move) ajuda no diagnóstico.",
    "Ruptura da cabeça medial (\"perna de tênis\") causa dor súbita na panturrilha.",
    "A trombose venosa profunda costuma se manifestar na panturrilha, com dor, edema e calor.",
    "Reflexo aquileu (S1–S2).",
  ],
  origin: "Cabeça medial: face poplítea do fêmur, acima do côndilo medial. Cabeça lateral: côndilo lateral do fêmur.",
  insertion: "Face posterior do calcâneo, pelo tendão do calcâneo (de Aquiles).",
  nerve: "Nervo tibial (S1–S2).",
  artery: "Artérias surais, ramos da artéria poplítea.",
});

muscle3d("soleus", "leg_back", "Músculo sóleo", "Musculus soleus", "Soleus", {
  summary: "Músculo largo e achatado, profundo ao gastrocnêmio. Cruza apenas o tornozelo. Tem a forma do peixe linguado, e daí vem o nome (do latim solea, sandália).",
  action: [
    "Faz flexão plantar, sobretudo de forma sustentada.",
    "Impede que o corpo caia para a frente na posição em pé.",
    "Funciona como \"coração periférico\": ao contrair, comprime as veias da panturrilha e empurra o sangue em direção ao coração.",
  ],
  clinical: [
    "A bomba muscular da panturrilha é a razão de se recomendar movimentar os pés em viagens longas, para reduzir o risco de trombose venosa.",
    "O sóleo é um local frequente de trombos em pacientes acamados.",
  ],
  origin: "Cabeça e terço superior da fíbula, linha do sóleo e borda medial da tíbia.",
  insertion: "Face posterior do calcâneo, pelo tendão do calcâneo.",
  nerve: "Nervo tibial (S1–S2).",
  artery: "Artérias tibial posterior, fibular e surais.",
});

muscle3d("plantaris", "leg_back", "Músculo plantar", "Musculus plantaris", "Plantaris", {
  summary: "Pequeno músculo com tendão longuíssimo e fino, entre o gastrocnêmio e o sóleo. É vestigial no ser humano e está ausente em parte das pessoas.",
  action: ["Auxilia na flexão plantar e na flexão do joelho, com contribuição mínima."],
  clinical: [
    "Sua ruptura pode ser confundida com trombose venosa profunda, pela dor súbita na panturrilha.",
    "O tendão é usado como enxerto em cirurgias reconstrutivas de tendão.",
  ],
  origin: "Linha supracondilar lateral do fêmur.",
  insertion: "Calcâneo, medialmente ao tendão do calcâneo.",
  nerve: "Nervo tibial (S1–S2).",
  artery: "Artérias surais e ramos da artéria poplítea.",
});

muscle3d("popliteus", "leg_back", "Músculo poplíteo", "Musculus popliteus", "Popliteus", {
  summary: "Músculo triangular e pequeno, no assoalho da fossa poplítea. Tem um papel mecânico específico: destravar o joelho.",
  action: [
    "No início da flexão, faz rotação lateral do fêmur sobre a tíbia fixa (ou rotação medial da tíbia), o que \"destrava\" o joelho estendido.",
    "Tracionando o menisco lateral, evita que ele seja prensado durante a flexão.",
  ],
  clinical: ["Seu tendão é intracapsular. Lesões do canto posterolateral do joelho podem envolvê-lo."],
  origin: "Face lateral do côndilo lateral do fêmur (tendão intracapsular).",
  insertion: "Face posterior da tíbia, acima da linha do sóleo.",
  nerve: "Nervo tibial (L4–S1).",
  artery: "Artérias geniculares inferiores e tibial posterior.",
});

muscle3d("tibialis_posterior", "leg_back", "Músculo tibial posterior", "Musculus tibialis posterior", "Tibialis posterior", {
  summary: "O músculo mais profundo da perna. Seu tendão passa atrás do maléolo medial e se fixa em vários ossos do pé, sustentando o arco longitudinal medial.",
  action: [
    "Faz inversão do pé.",
    "Auxilia na flexão plantar.",
    "Sustenta o arco longitudinal medial.",
  ],
  clinical: ["A disfunção do tendão do tibial posterior é uma causa comum de pé plano adquirido do adulto. Aparece como dor e inchaço atrás do maléolo medial e dificuldade em ficar na ponta do pé."],
  origin: "Membrana interóssea e faces posteriores da tíbia e da fíbula.",
  insertion: "Tuberosidade do navicular, cuneiformes, cubóide e bases dos metatarsais 2 a 4.",
  nerve: "Nervo tibial (L4–L5).",
  artery: "Artérias tibial posterior e fibular.",
});

muscle3d("flexor_digitorum_longus", "leg_back", "Músculo flexor longo dos dedos", "Musculus flexor digitorum longus", "Flexor digitorum longus", {
  summary: "Músculo profundo da panturrilha. Seu tendão passa atrás do maléolo medial e se divide para os quatro dedos laterais.",
  action: [
    "Flexiona os dedos 2 a 5.",
    "Auxilia na flexão plantar e na inversão do pé.",
  ],
  clinical: ["Na síndrome do túnel do tarso, o nervo tibial é comprimido sob o retináculo dos flexores, ao lado deste tendão, com dor e formigamento na planta do pé."],
  origin: "Face posterior da tíbia, abaixo da linha do sóleo.",
  insertion: "Bases das falanges distais dos dedos 2 a 5.",
  nerve: "Nervo tibial (L5–S2).",
  artery: "Artéria tibial posterior.",
});

muscle3d("flexor_hallucis_longus", "leg_back", "Músculo flexor longo do hálux", "Musculus flexor hallucis longus", "Flexor hallucis longus", {
  summary: "Músculo profundo da panturrilha, na face lateral. Seu tendão passa por baixo do sustentáculo do tálus e vai até o hálux.",
  action: [
    "Flexiona o hálux.",
    "Auxilia na flexão plantar e na impulsão do pé na marcha.",
  ],
  clinical: ["A tendinopatia deste músculo é comum em bailarinos, por causa dos movimentos repetidos de ponta (em relevé)."],
  origin: "Dois terços inferiores da face posterior da fíbula.",
  insertion: "Base da falange distal do hálux.",
  nerve: "Nervo tibial (S2–S3).",
  artery: "Artéria fibular.",
});

/* =====================================================================
   FOOT
   ===================================================================== */

muscle3d("foot_intrinsics", "foot", "Músculos intrínsecos do pé", "Musculi pedis", "Intrinsic muscles of the foot", {
  summary: "Grupo de pequenos músculos que nascem e se inserem no próprio pé. Os mostrados aqui incluem o abdutor do hálux, o flexor curto dos dedos, o quadrado plantar, os lumbricais, os interósseos plantares, os músculos do dedo mínimo e as cabeças do flexor curto e do adutor do hálux.",
  action: [
    "Sustentam os arcos do pé.",
    "Fazem movimentos finos dos dedos e ajudam no equilíbrio.",
    "Ajudam a distribuir a carga na planta durante a marcha.",
  ],
  clinical: [
    "Na neuropatia diabética, o enfraquecimento desses músculos contribui para dedos em garra e deformidades do pé, que aumentam o risco de úlceras.",
    "A fáscia plantar, que não é músculo, mas sustenta o arco com eles, está envolvida na fascite plantar, causa comum de dor no calcanhar.",
  ],
  origin: "Variável: calcâneo, ossos do tarso e tendões dos flexores longos.",
  insertion: "Variável: falanges dos dedos e sesamoides.",
  nerve: "Nervos plantar medial e plantar lateral (ramos do tibial).",
  artery: "Artérias plantar medial e plantar lateral.",
});

/* =====================================================================
   BONES
   ===================================================================== */

bone3d("hip_bone", "Osso do quadril", "Os coxae", "Hip bone", {
  summary: "Osso largo e irregular formado pela fusão de três ossos, o ílio, o ísquio e o púbis, que se encontram no acetábulo, a cavidade da articulação do quadril.",
  action: [
    "Transmite o peso do tronco para os membros inferiores.",
    "Protege as vísceras pélvicas.",
    "Oferece inserção a músculos do quadril, da coxa, do abdome e do assoalho pélvico.",
  ],
  clinical: [
    "As fraturas da pelve costumam resultar de traumas de alta energia e podem causar sangramento grave.",
    "A displasia do desenvolvimento do quadril, em que o acetábulo é raso, é pesquisada em recém-nascidos.",
  ],
  facts: [
    ["Partes", "Ílio, ísquio e púbis (fundidos por volta da adolescência)"],
    ["Articulações", "Sacroilíaca, sínfise púbica e quadril (com o fêmur)"],
  ],
});

bone3d("sacrum", "Sacro", "Os sacrum", "Sacrum", {
  summary: "Osso triangular formado pela fusão de cinco vértebras sacrais. Fica entre os dois ossos do quadril, no fundo da pelve, e se articula com L5 acima e com o cóccix abaixo.",
  action: [
    "Transmite o peso da coluna para a pelve.",
    "Protege os nervos da cauda equina e dá passagem aos nervos sacrais pelos forames sacrais.",
  ],
  clinical: [
    "Em pessoas acamadas, a região sacral é o local mais comum de lesão por pressão.",
    "A disfunção da articulação sacroilíaca é uma causa de dor lombar baixa e na nádega.",
  ],
  facts: [
    ["Vértebras fundidas", "5 (S1 a S5)"],
    ["Articulações", "L5, cóccix e ossos do quadril"],
  ],
});

bone3d("femur", "Fêmur", "Os femoris", "Femur", {
  summary: "O osso mais longo, mais pesado e mais forte do corpo. Vai do quadril ao joelho e suporta cargas muitas vezes maiores que o peso corporal na corrida e nos saltos.",
  action: [
    "Sustenta o peso do corpo e transmite a carga do quadril para a tíbia.",
    "Dá inserção a muitos músculos do quadril e da coxa.",
    "A medula óssea vermelha produz células do sangue.",
  ],
  clinical: [
    "A fratura do colo do fêmur é comum em idosos com osteoporose. Pode lesar os vasos que nutrem a cabeça do fêmur (ramos da artéria circunflexa femoral medial) e levar à necrose avascular.",
    "Fraturas da diáfise exigem muita energia e podem causar perda de sangue importante.",
  ],
  facts: [
    ["Comprimento típico", "cerca de 40 a 50 cm no adulto"],
    ["Ângulo cervicodiafisário", "cerca de 125°"],
    ["Pontos de referência", "Cabeça, colo, trocanteres maior e menor, linha áspera e côndilos"],
  ],
});

bone3d("patella", "Patela", "Patella", "Patella", {
  summary: "O maior osso sesamoide do corpo, dentro do tendão do quadríceps, na frente do joelho. Popularmente é a \"rótula\".",
  action: [
    "Aumenta o braço de alavanca do quadríceps e, com isso, a força da extensão do joelho.",
    "Protege a frente da articulação do joelho.",
  ],
  clinical: [
    "A luxação da patela ocorre quase sempre para lateral.",
    "A síndrome da dor femoropatelar (às vezes chamada de condromalácia) causa dor na frente do joelho, em especial ao subir e descer escadas.",
    "Fraturas ocorrem por queda sobre o joelho ou pela tração súbita do quadríceps.",
  ],
  facts: [
    ["Tipo de osso", "Sesamoide (dentro de um tendão)"],
    ["Articula-se com", "Face patelar do fêmur"],
  ],
});

bone3d("tibia", "Tíbia", "Tibia", "Tibia", {
  summary: "O osso medial e mais grosso da perna. Sustenta quase todo o peso do corpo que desce do joelho para o tornozelo. Sua crista anterior é palpável logo sob a pele.",
  action: [
    "Transmite o peso do fêmur ao pé.",
    "Forma, com a fíbula, a articulação do tornozelo (o maléolo medial é a parte da tíbia).",
    "Dá inserção ao quadríceps (pela tuberosidade) e aos músculos da perna.",
  ],
  clinical: [
    "Por ter pouca cobertura de partes moles na frente, a tíbia tem a fratura exposta mais comum entre os ossos longos.",
    "Doença de Osgood-Schlatter: dor na tuberosidade da tíbia em adolescentes ativos, por tração repetida do ligamento da patela.",
    "Fraturas da tíbia podem provocar síndrome compartimental.",
  ],
  facts: [
    ["Pontos de referência", "Platô tibial, tuberosidade, crista anterior e maléolo medial"],
    ["Articula-se com", "Fêmur, fíbula e tálus"],
  ],
});

bone3d("fibula", "Fíbula", "Fibula", "Fibula", {
  summary: "Osso longo e fino, lateral à tíbia. Quase não sustenta peso, mas serve de inserção para músculos e forma o maléolo lateral do tornozelo.",
  action: [
    "Forma a parte lateral da articulação do tornozelo (maléolo lateral).",
    "Dá origem a muitos músculos da perna.",
  ],
  clinical: [
    "O nervo fibular comum contorna o colo da fíbula, ponto vulnerável a golpes, fraturas e gesso apertado, com risco de pé caído.",
    "As fraturas do maléolo lateral são muito comuns em entorses de tornozelo.",
    "Um segmento de fíbula pode ser retirado para reconstruir outros ossos, sem grande prejuízo funcional.",
  ],
  facts: [
    ["Pontos de referência", "Cabeça, colo e maléolo lateral"],
    ["Articula-se com", "Tíbia e tálus"],
  ],
});

bone3d("talus", "Tálus", "Talus", "Talus", {
  summary: "Osso do tarso que liga a perna ao pé. Fica encaixado entre a tíbia e a fíbula, e é o único osso do pé que se articula com elas. Não tem inserção muscular.",
  action: [
    "Transmite o peso da perna ao pé.",
    "Permite a flexão dorsal e plantar do tornozelo.",
  ],
  clinical: [
    "A maior parte de sua superfície é coberta por cartilagem, com pouca irrigação. Fraturas do colo do tálus podem causar necrose avascular.",
    "Lesões osteocondrais do tálus causam dor persistente após entorses.",
  ],
  facts: [
    ["Articula-se com", "Tíbia, fíbula, calcâneo e navicular"],
    ["Inserções musculares", "Nenhuma"],
  ],
});

bone3d("calcaneus", "Calcâneo", "Calcaneus", "Calcaneus", {
  summary: "O maior osso do pé e o que forma o calcanhar. Recebe o tendão do calcâneo (de Aquiles), o mais forte do corpo.",
  action: [
    "Suporta o peso do corpo no apoio do calcanhar.",
    "Serve de alavanca para o tríceps sural.",
    "Sustenta o tálus pelo sustentáculo do tálus.",
  ],
  clinical: [
    "Fraturas do calcâneo ocorrem em quedas de altura e podem estar associadas a fraturas da coluna lombar.",
    "Fascite plantar e esporão do calcâneo causam dor no calcanhar, pior nos primeiros passos pela manhã.",
    "Doença de Sever: apofisite do calcâneo em crianças ativas.",
  ],
  facts: [
    ["Maior osso do", "tarso"],
    ["Inserção principal", "Tendão do calcâneo (de Aquiles)"],
  ],
});

bone3d("tarsals_other", "Outros ossos do tarso", "Ossa tarsi", "Other tarsal bones", {
  summary: "O navicular, o cubóide e os três cuneiformes (medial, intermédio e lateral). Junto com o tálus e o calcâneo, formam o tarso e a arquitetura em arco do pé.",
  action: [
    "Formam os arcos longitudinal e transverso do pé.",
    "Absorvem impacto e distribuem a carga do tálus para os metatarsais.",
  ],
  clinical: [
    "A fratura de estresse do navicular é uma lesão de atletas, difícil de diagnosticar, que causa dor vaga no dorso do meio do pé.",
    "Alterações dos arcos aparecem como pé plano ou pé cavo.",
  ],
  facts: [
    ["Ossos", "Navicular, cubóide e três cuneiformes"],
    ["Total do tarso", "7 ossos"],
  ],
});

bone3d("metatarsals", "Metatarsais", "Ossa metatarsi", "Metatarsal bones", {
  summary: "Cinco ossos longos, numerados de 1 (medial, o do hálux) a 5 (lateral). O primeiro é o mais curto e mais grosso, e carrega a maior parte da carga da região anterior do pé.",
  action: [
    "Formam o antepé e transmitem a carga aos dedos.",
    "Dão inserção a músculos como o tibial anterior, o fibular longo e o fibular curto.",
  ],
  clinical: [
    "Fraturas de estresse, sobretudo do 2º metatarsal, ocorrem em corredores e em quem aumenta o treino de forma brusca.",
    "A fratura de Jones, na base do 5º metatarsal, tem cicatrização lenta por conta da baixa irrigação local.",
  ],
  facts: [
    ["Quantidade", "5"],
    ["Articulam-se com", "Cuneiformes e cubóide (atrás) e falanges proximais (na frente)"],
  ],
});

bone3d("toe_phalanges", "Falanges do pé", "Ossa digitorum pedis", "Phalanges of the foot", {
  summary: "Os ossos dos dedos do pé. O hálux tem duas falanges (proximal e distal) e cada um dos outros quatro dedos tem três (proximal, média e distal).",
  action: [
    "Dão o apoio final da pisada e a impulsão.",
    "Ajudam no equilíbrio.",
  ],
  clinical: [
    "Fraturas por chute no móvel ou queda de objeto atingem com frequência o hálux e o dedo mínimo.",
    "Hálux valgo (joanete), dedo em martelo e dedo em garra são deformidades comuns.",
    "A gota costuma começar na articulação do hálux com o metatarsal (podagra).",
  ],
  facts: [
    ["Total", "14 falanges"],
    ["Hálux", "2 falanges"],
    ["Dedos 2 a 5", "3 falanges cada"],
  ],
});

bone3d("sesamoids_foot", "Sesamoides do pé", "Ossa sesamoidea pedis", "Sesamoid bones of the foot", {
  summary: "Dois pequenos ossos redondos sob a cabeça do 1º metatarsal, dentro do tendão do flexor curto do hálux. Funcionam como uma polia para esse tendão.",
  action: [
    "Protegem o tendão e aumentam a alavanca do flexor curto do hálux.",
    "Absorvem parte da pressão sob o início do hálux.",
  ],
  clinical: [
    "A sesamoidite e as fraturas de estresse causam dor sob o início do hálux, comum em corredores e dançarinos.",
  ],
  facts: [
    ["Quantidade", "2 (medial e lateral)"],
    ["Local", "Sob a cabeça do 1º metatarsal"],
  ],
});

/* =====================================================================
   FUNCTIONAL GROUPS AND SEARCH TERMS
   The model has each muscle separately, but people look for the group
   name ("quadríceps"), so the group is shown in the data tab and searched.
   ===================================================================== */

const GROUPS_3D = [
  ["Quadríceps femoral", ["rectus_femoris", "vastus_lateralis", "vastus_medialis", "vastus_intermedius"]],
  ["Isquiotibiais", ["biceps_femoris", "semitendinosus", "semimembranosus"]],
  ["Adutores da coxa", ["adductor_longus", "adductor_brevis", "adductor_magnus", "gracilis", "pectineus"]],
  ["Glúteos", ["gluteus_maximus", "gluteus_medius", "gluteus_minimus"]],
  ["Rotadores laterais curtos do quadril", ["piriformis", "gemellus_superior", "gemellus_inferior", "obturator_internus", "obturator_externus", "quadratus_femoris"]],
  ["Iliopsoas", ["iliacus", "psoas_major"]],
  ["Tríceps sural", ["gastrocnemius", "soleus"]],
  ["Fibulares", ["fibularis_longus", "fibularis_brevis", "fibularis_tertius"]],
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
};

for (const [label, keys] of GROUPS_3D) {
  for (const k of keys) STRUCTURES_3D[k].group = label;
}
for (const [k, terms] of Object.entries(SEARCH_TERMS_3D)) STRUCTURES_3D[k].searchTerms = terms;

// Buttons of the region selector in the header. "regions" are ids of
// REGIONS_3D; "extra" adds structures (bones) that live in the "bones" region.
const REGION_FOCUS_3D = {
  hip: { regions: ["hip"], extra: ["hip_bone", "sacrum"] },
  thigh: { regions: ["thigh_front", "thigh_medial", "thigh_back"], extra: ["femur", "patella"] },
  leg: { regions: ["leg_front", "leg_lateral", "leg_back"], extra: ["tibia", "fibula"] },
  foot: { regions: ["foot"], extra: ["talus", "calcaneus", "tarsals_other", "metatarsals", "toe_phalanges", "sesamoids_foot"] },
};
