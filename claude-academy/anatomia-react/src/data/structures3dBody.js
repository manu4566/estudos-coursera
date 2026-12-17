// Text for the structures of the trunk, shoulder, arm, forearm, neck and head.
// Names follow the Terminologia Anatômica. Nerve levels and arteries are the
// ones given by standard anatomy textbooks (Moore, Gray's); they must be
// checked against a textbook before any use beyond study.

import { bone3d, muscle3d } from "./curated3d.js";

/* =====================================================================
   SHOULDER GIRDLE AND TRUNK: MUSCLES
   ===================================================================== */

muscle3d("trapezius", "shoulder", "Músculo trapézio", "Musculus trapezius", "Trapezius", {
  summary: "Músculo largo e triangular que cobre a parte posterior do pescoço e do tórax superior. Suas três partes (descendente, transversa e ascendente) atuam de forma diferente sobre a escápula.",
  action: [
    "A parte descendente eleva a escápula (encolher os ombros).",
    "A parte transversa retrai a escápula, aproximando-a da coluna.",
    "A parte ascendente deprime a escápula. Em conjunto, fazem a rotação superior da escápula, necessária para elevar o braço acima da cabeça.",
  ],
  clinical: [
    "A lesão do nervo acessório (NC XI), por exemplo em cirurgias do pescoço, causa queda do ombro e dificuldade para elevar o braço acima da horizontal. O teste é pedir que o paciente encolha os ombros contra resistência.",
    "A tensão do trapézio superior é uma causa muito comum de dor cervical e cefaleia tensional.",
  ],
  origin: "Protuberância occipital externa, ligamento nucal e processos espinhosos de C7 a T12.",
  insertion: "Terço lateral da clavícula, acrômio e espinha da escápula.",
  nerve: "Nervo acessório (NC XI), para a função motora, com ramos de C3–C4 para a propriocepção.",
  artery: "Artéria cervical transversa (ramo superficial), artéria occipital e ramos das artérias intercostais posteriores.",
});

muscle3d("deltoid", "shoulder", "Músculo deltoide", "Musculus deltoideus", "Deltoid", {
  summary: "Músculo espesso que dá o contorno arredondado do ombro. Tem três partes, clavicular, acromial e espinal, que lembram a letra grega delta.",
  action: [
    "A parte acromial faz a abdução do braço, entre cerca de 15° e 90°.",
    "A parte clavicular faz flexão e rotação medial do braço.",
    "A parte espinal faz extensão e rotação lateral.",
  ],
  clinical: [
    "O nervo axilar contorna o colo cirúrgico do úmero. Fratura nessa região ou luxação anterior do ombro podem lesioná-lo, com atrofia do deltoide, perda da abdução e anestesia na face lateral do ombro.",
    "Local comum de injeção intramuscular de pequeno volume (vacinas), a cerca de três dedos abaixo do acrômio, longe do nervo axilar.",
  ],
  origin: "Terço lateral da clavícula (parte clavicular), acrômio (parte acromial) e espinha da escápula (parte espinal).",
  insertion: "Tuberosidade para o deltoide, na face lateral do úmero.",
  nerve: "Nervo axilar (C5–C6).",
  artery: "Artéria circunflexa posterior do úmero e ramo deltóideo da artéria toracoacromial.",
});

muscle3d("pectoralis_major", "trunk", "Músculo peitoral maior", "Musculus pectoralis major", "Pectoralis major", {
  summary: "Músculo grande e em leque, na parte anterior do tórax. Forma o limite anterior da axila. Tem partes clavicular, esternocostal e abdominal.",
  action: [
    "Aduz e faz rotação medial do braço.",
    "A parte clavicular também flexiona o braço.",
    "Com o braço fixo, ajuda a elevar o tronco (nas flexões de braço e barras).",
  ],
  clinical: [
    "A ruptura do tendão ocorre em levantamento de peso, sobretudo no supino, e deforma o contorno anterior da axila.",
    "A síndrome de Poland é uma malformação em que o peitoral maior está ausente de um dos lados.",
    "Em mastectomias, a relação com o músculo é importante para o planejamento cirúrgico e para reconstruções.",
  ],
  origin: "Metade medial da clavícula, esterno, cartilagens costais das costelas 1 a 6 e aponeurose do oblíquo externo.",
  insertion: "Lábio lateral do sulco intertubercular do úmero.",
  nerve: "Nervos peitorais lateral e medial (C5–T1).",
  artery: "Ramo peitoral da artéria toracoacromial e ramos perfurantes da artéria torácica interna.",
});

muscle3d("pectoralis_minor", "trunk", "Músculo peitoral menor", "Musculus pectoralis minor", "Pectoralis minor", {
  summary: "Músculo triangular e profundo, sob o peitoral maior. Suas relações com o plexo braquial e os vasos axilares têm importância clínica.",
  action: [
    "Protrai e deprime a escápula, puxando-a para a frente e para baixo.",
    "Com a escápula fixa, ajuda a elevar as costelas na inspiração forçada.",
  ],
  clinical: ["A artéria e a veia axilares e o plexo braquial passam sob o peitoral menor. Sua contratura pode comprimi-los e contribuir para a síndrome do desfiladeiro torácico."],
  origin: "Faces externas das costelas 3 a 5.",
  insertion: "Processo coracoide da escápula.",
  nerve: "Nervo peitoral medial (C8–T1).",
  artery: "Ramo peitoral da artéria toracoacromial.",
});

muscle3d("serratus_anterior", "trunk", "Músculo serrátil anterior", "Musculus serratus anterior", "Serratus anterior", {
  summary: "Músculo que cobre a parede lateral do tórax e mantém a escápula encostada nas costelas. Suas digitações lembram os dentes de uma serra.",
  action: [
    "Protrai a escápula (o movimento de socar).",
    "Faz a rotação superior da escápula, indispensável para elevar o braço acima de 90°.",
    "Mantém a borda medial da escápula junto ao tórax.",
  ],
  clinical: [
    "A lesão do nervo torácico longo (mastectomia com dissecção axilar, trauma, compressão) deixa a escápula \"alada\": a borda medial se projeta para trás, sobretudo ao empurrar uma parede.",
  ],
  origin: "Faces externas das costelas 1 a 8 (ou 9).",
  insertion: "Face costal da borda medial da escápula.",
  nerve: "Nervo torácico longo (C5–C7).",
  artery: "Artéria torácica lateral e artéria toracodorsal.",
});

muscle3d("rhomboid_major", "shoulder", "Músculo romboide maior", "Musculus rhomboideus major", "Rhomboid major", {
  summary: "Músculo em forma de losango, profundo ao trapézio, entre a coluna e a borda medial da escápula.",
  action: ["Retrai a escápula, aproximando-a da coluna.", "Faz a rotação inferior da escápula e a fixa contra o tórax."],
  clinical: ["Fraqueza dos romboides (lesão do nervo dorsal da escápula) deixa a escápula discretamente alada e dificulta puxar os ombros para trás."],
  origin: "Processos espinhosos de T2 a T5.",
  insertion: "Borda medial da escápula, abaixo da espinha.",
  nerve: "Nervo dorsal da escápula (C4–C5).",
  artery: "Artéria dorsal da escápula.",
});

muscle3d("rhomboid_minor", "shoulder", "Músculo romboide menor", "Musculus rhomboideus minor", "Rhomboid minor", {
  summary: "Pequeno músculo logo acima do romboide maior, em geral separado dele por uma linha de tecido conjuntivo.",
  action: ["Retrai a escápula e a fixa contra o tórax, junto com o romboide maior."],
  clinical: ["Seu nervo, o dorsal da escápula, atravessa o escaleno médio, e pode ser comprimido ali."],
  origin: "Ligamento nucal e processos espinhosos de C7 e T1.",
  insertion: "Borda medial da escápula, na altura da base da espinha.",
  nerve: "Nervo dorsal da escápula (C4–C5).",
  artery: "Artéria dorsal da escápula.",
});

muscle3d("levator_scapulae", "shoulder", "Músculo levantador da escápula", "Musculus levator scapulae", "Levator scapulae", {
  summary: "Músculo longo e fino que liga as vértebras cervicais ao ângulo superior da escápula.",
  action: ["Eleva a escápula.", "Com a escápula fixa, inclina o pescoço para o mesmo lado."],
  clinical: ["Uma das causas mais comuns de dor na lateral do pescoço e no \"canto\" da escápula, por tensão ou postura mantida (uso prolongado de computador, dormir mal)."],
  origin: "Processos transversos de C1 a C4.",
  insertion: "Ângulo superior e parte superior da borda medial da escápula.",
  nerve: "Nervo dorsal da escápula (C5) e ramos de C3–C4.",
  artery: "Artéria cervical transversa e artéria dorsal da escápula.",
});

muscle3d("supraspinatus", "shoulder", "Músculo supraespinal", "Musculus supraspinatus", "Supraspinatus", {
  summary: "Um dos quatro músculos do manguito rotador (supraespinal, infraespinal, redondo menor e subescapular). Fica acima da espinha da escápula e seu tendão passa sob o acrômio.",
  action: ["Inicia a abdução do braço (primeiros 15°).", "Mantém a cabeça do úmero encaixada na cavidade glenoidal."],
  clinical: [
    "É o tendão do manguito rotador mais acometido por lesões. A tendinopatia e a ruptura causam dor no ombro, em especial ao elevar o braço (arco doloroso entre cerca de 60° e 120°).",
    "Síndrome do impacto subacromial: o tendão é comprimido entre o úmero e o acrômio.",
    "O teste da \"lata vazia\" avalia o músculo.",
  ],
  origin: "Fossa supraespinal da escápula.",
  insertion: "Faceta superior do tubérculo maior do úmero.",
  nerve: "Nervo supraescapular (C5–C6).",
  artery: "Artéria supraescapular.",
});

muscle3d("infraspinatus", "shoulder", "Músculo infraespinal", "Musculus infraspinatus", "Infraspinatus", {
  summary: "Músculo triangular que ocupa a fossa infraespinal, abaixo da espinha da escápula. Faz parte do manguito rotador.",
  action: ["Faz rotação lateral do braço.", "Estabiliza a cabeça do úmero na articulação do ombro."],
  clinical: ["A ruptura do manguito pode atingi-lo junto com o supraespinal. A fraqueza aparece como dificuldade de girar o braço para fora (por exemplo, para pentear o cabelo)."],
  origin: "Fossa infraespinal da escápula.",
  insertion: "Faceta média do tubérculo maior do úmero.",
  nerve: "Nervo supraescapular (C5–C6).",
  artery: "Artérias supraescapular e circunflexa da escápula.",
});

muscle3d("teres_minor", "shoulder", "Músculo redondo menor", "Musculus teres minor", "Teres minor", {
  summary: "Pequeno músculo cilíndrico, logo abaixo do infraespinal. Faz parte do manguito rotador.",
  action: ["Faz rotação lateral do braço.", "Estabiliza a cabeça do úmero."],
  clinical: ["Forma o limite superior do espaço quadrangular, por onde passa o nervo axilar com a artéria circunflexa posterior do úmero."],
  origin: "Parte superior da borda lateral da escápula.",
  insertion: "Faceta inferior do tubérculo maior do úmero.",
  nerve: "Nervo axilar (C5–C6).",
  artery: "Artéria circunflexa da escápula.",
});

muscle3d("teres_major", "shoulder", "Músculo redondo maior", "Musculus teres major", "Teres major", {
  summary: "Músculo espesso que sobe do ângulo inferior da escápula até o úmero. Não faz parte do manguito rotador.",
  action: ["Aduz e faz rotação medial do braço.", "Ajuda na extensão do braço."],
  clinical: ["Com o redondo menor e a cabeça longa do tríceps, delimita os espaços triangular e quadrangular da região posterior do ombro, por onde passam vasos e nervos."],
  origin: "Ângulo inferior e parte inferior da borda lateral da escápula.",
  insertion: "Lábio medial do sulco intertubercular do úmero.",
  nerve: "Nervo subescapular inferior (C5–C6).",
  artery: "Artéria circunflexa da escápula.",
});

muscle3d("subscapularis", "shoulder", "Músculo subescapular", "Musculus subscapularis", "Subscapularis", {
  summary: "O maior e mais potente dos músculos do manguito rotador. Ocupa a fossa subescapular, na face anterior da escápula, entre a escápula e o tórax.",
  action: ["Faz rotação medial do braço.", "Estabiliza a face anterior da articulação do ombro, impedindo a luxação anterior."],
  clinical: ["Sua ruptura é avaliada com o teste de Gerber (lift-off): o paciente não consegue afastar a mão das costas contra resistência."],
  origin: "Fossa subescapular da escápula.",
  insertion: "Tubérculo menor do úmero.",
  nerve: "Nervos subescapulares superior e inferior (C5–C7).",
  artery: "Artérias subescapular e dorsal da escápula.",
});

muscle3d("external_oblique", "trunk", "Músculo oblíquo externo do abdome", "Musculus obliquus externus abdominis", "External oblique", {
  summary: "O mais superficial e maior dos músculos laterais do abdome. Suas fibras correm para baixo e para frente, como as mãos que entram nos bolsos.",
  action: [
    "Flexiona e faz rotação do tronco para o lado oposto.",
    "Comprime o abdome, ajudando na tosse, no vômito, na defecação e no parto.",
  ],
  clinical: [
    "Sua aponeurose forma o ligamento inguinal na borda inferior e o canal inguinal, ponto de passagem das hérnias inguinais.",
    "Com o oblíquo interno e o transverso do abdome, compõe a parede abdominal lateral.",
  ],
  origin: "Faces externas das costelas 5 a 12.",
  insertion: "Crista ilíaca (metade anterior), linha alba (por aponeurose) e tubérculo púbico.",
  nerve: "Nervos intercostais T7–T11 e nervo subcostal (T12).",
  artery: "Artérias intercostais posteriores, epigástricas superior e inferior e circunflexa ilíaca profunda.",
});

muscle3d("intercostal_muscles", "trunk", "Músculos intercostais", "Musculi intercostales", "Intercostal muscles", {
  summary: "Três camadas de músculos entre as costelas: externos, internos e íntimos. Preenchem os espaços intercostais e sustentam a parede do tórax.",
  action: [
    "Os externos elevam as costelas na inspiração.",
    "Os internos e os íntimos abaixam as costelas na expiração forçada.",
    "Mantêm os espaços intercostais rígidos e evitam que cedam à pressão da respiração.",
  ],
  clinical: [
    "O feixe vasculonervoso (veia, artéria e nervo, de cima para baixo) corre no sulco da borda inferior de cada costela, entre as camadas interna e íntima.",
    "Por isso, agulhas para drenagem ou punção do tórax entram rente à borda superior da costela de baixo.",
  ],
  origin: "Borda inferior de cada costela (e sulco costal).",
  insertion: "Borda superior da costela imediatamente abaixo.",
  nerve: "Nervos intercostais (ramos ventrais de T1 a T11).",
  artery: "Artérias intercostais posteriores e anteriores (ramos da torácica interna).",
});

/* =====================================================================
   ARM AND FOREARM: MUSCLES
   ===================================================================== */

muscle3d("biceps_brachii", "arm", "Músculo bíceps braquial", "Musculus biceps brachii", "Biceps brachii", {
  summary: "Músculo da face anterior do braço, com duas cabeças (longa e curta) que se unem em um só ventre. Atravessa o ombro e o cotovelo.",
  action: [
    "Flexiona o cotovelo.",
    "É o principal supinador do antebraço, sobretudo com o cotovelo fletido (girar uma chave de fenda).",
    "Auxilia na flexão do ombro.",
  ],
  clinical: [
    "A ruptura do tendão da cabeça longa deixa o ventre muscular retraído, o chamado sinal do \"Popeye\".",
    "O reflexo bicipital testa os níveis C5–C6 e o nervo musculocutâneo.",
  ],
  origin: "Cabeça longa: tubérculo supraglenoidal da escápula. Cabeça curta: ápice do processo coracoide.",
  insertion: "Tuberosidade do rádio e fáscia do antebraço (aponeurose bicipital).",
  nerve: "Nervo musculocutâneo (C5–C6).",
  artery: "Artéria braquial.",
});

muscle3d("brachialis", "arm", "Músculo braquial", "Musculus brachialis", "Brachialis", {
  summary: "Músculo profundo ao bíceps, na parte inferior da face anterior do úmero. É o principal flexor do cotovelo.",
  action: ["Flexiona o cotovelo, qualquer que seja a posição do antebraço (pronado ou supinado)."],
  clinical: ["É chamado de \"cavalo de carga\" do cotovelo. Fraturas supracondilares do úmero, comuns em crianças, ficam logo atrás dele."],
  origin: "Metade distal da face anterior do úmero.",
  insertion: "Tuberosidade da ulna e processo coronoide.",
  nerve: "Nervo musculocutâneo (C5–C6), com um pequeno ramo do nervo radial.",
  artery: "Artéria braquial e artéria recorrente radial.",
});

muscle3d("coracobrachialis", "arm", "Músculo coracobraquial", "Musculus coracobrachialis", "Coracobrachialis", {
  summary: "Músculo pequeno e alongado, na parte superior e medial do braço, junto à cabeça curta do bíceps.",
  action: ["Flexiona e aduz o braço.", "Ajuda a estabilizar a cabeça do úmero."],
  clinical: ["O nervo musculocutâneo atravessa este músculo, que serve de referência para encontrá-lo."],
  origin: "Ápice do processo coracoide da escápula.",
  insertion: "Terço médio da face medial do úmero.",
  nerve: "Nervo musculocutâneo (C5–C7).",
  artery: "Artéria braquial.",
});

muscle3d("triceps_brachii", "arm", "Músculo tríceps braquial", "Musculus triceps brachii", "Triceps brachii", {
  summary: "O músculo da face posterior do braço, com três cabeças (longa, lateral e medial) e um tendão comum. É o principal extensor do cotovelo.",
  action: [
    "Estende o cotovelo.",
    "A cabeça longa também estende e aduz o ombro.",
    "Atua em empurrar, em apoios e em lançamentos.",
  ],
  clinical: [
    "O reflexo tricipital testa o nível C7.",
    "O nervo radial passa pelo sulco do nervo radial, atrás do úmero. Fratura da diáfise nesse ponto causa a \"mão caída\", mas o tríceps pode ser poupado, porque seus ramos saem acima do sulco.",
  ],
  origin: "Cabeça longa: tubérculo infraglenoidal da escápula. Cabeça lateral: face posterior do úmero, acima do sulco do nervo radial. Cabeça medial: face posterior do úmero, abaixo do sulco.",
  insertion: "Face posterior do olécrano da ulna.",
  nerve: "Nervo radial (C6–C8).",
  artery: "Artéria braquial profunda.",
});

muscle3d("brachioradialis", "forearm", "Músculo braquiorradial", "Musculus brachioradialis", "Brachioradialis", {
  summary: "Músculo superficial da borda lateral do antebraço. Nasce no braço, mas forma o relevo lateral do antebraço, logo abaixo do cotovelo.",
  action: ["Flexiona o cotovelo, sobretudo com o antebraço em posição neutra (como ao segurar um martelo)."],
  clinical: [
    "Embora flexione o cotovelo, é inervado pelo nervo radial (e não pelo musculocutâneo).",
    "O reflexo braquiorradial (estiloradial) testa os níveis C5–C6.",
  ],
  origin: "Crista supracondilar lateral do úmero.",
  insertion: "Processo estiloide do rádio.",
  nerve: "Nervo radial (C5–C6).",
  artery: "Artéria recorrente radial e artéria radial.",
});

muscle3d("pronator_teres", "forearm", "Músculo pronador redondo", "Musculus pronator teres", "Pronator teres", {
  summary: "Músculo oblíquo no antebraço anterior, com duas cabeças (umeral e ulnar). Forma o limite medial da fossa cubital.",
  action: ["Faz a pronação do antebraço (palma para baixo).", "Auxilia na flexão do cotovelo."],
  clinical: ["O nervo mediano passa entre as duas cabeças. A compressão nesse ponto é a síndrome do pronador, que causa dor no antebraço e formigamento na mão."],
  origin: "Cabeça umeral: epicôndilo medial do úmero. Cabeça ulnar: processo coronoide da ulna.",
  insertion: "Face lateral da parte média do rádio.",
  nerve: "Nervo mediano (C6–C7).",
  artery: "Artéria ulnar e artéria radial.",
});

muscle3d("flexor_carpi_radialis", "forearm", "Músculo flexor radial do carpo", "Musculus flexor carpi radialis", "Flexor carpi radialis", {
  summary: "Músculo superficial do antebraço anterior. Seu tendão é visível no punho, entre o tendão do palmar longo e a artéria radial.",
  action: ["Flexiona o punho.", "Faz o desvio radial (abdução) da mão."],
  clinical: ["Seu tendão é uma referência para o pulso radial, palpado imediatamente lateral a ele, e para a punção da artéria radial."],
  origin: "Epicôndilo medial do úmero.",
  insertion: "Bases do 2º e do 3º metacarpais.",
  nerve: "Nervo mediano (C6–C7).",
  artery: "Artéria radial.",
});

muscle3d("palmaris_longus", "forearm", "Músculo palmar longo", "Musculus palmaris longus", "Palmaris longus", {
  summary: "Músculo fino, de ventre curto e tendão longo, no meio do antebraço anterior. Está ausente em parte das pessoas e isso não prejudica a função da mão.",
  action: ["Flexiona o punho e tensiona a aponeurose palmar."],
  clinical: [
    "Por ser dispensável, seu tendão é muito usado como enxerto em cirurgias de mão e reconstruções.",
    "O tendão fica sobre o nervo mediano na altura do punho e serve de referência para o túnel do carpo.",
  ],
  origin: "Epicôndilo medial do úmero.",
  insertion: "Retináculo dos flexores e aponeurose palmar.",
  nerve: "Nervo mediano (C7–C8).",
  artery: "Artéria ulnar.",
});

muscle3d("flexor_carpi_ulnaris", "forearm", "Músculo flexor ulnar do carpo", "Musculus flexor carpi ulnaris", "Flexor carpi ulnaris", {
  summary: "Músculo superficial na borda medial do antebraço, com duas cabeças (umeral e ulnar) entre as quais passa o nervo ulnar.",
  action: ["Flexiona o punho.", "Faz o desvio ulnar (adução) da mão."],
  clinical: ["O nervo ulnar passa entre as duas cabeças, no túnel cubital, atrás do epicôndilo medial. É o local da \"batida no nervo do cotovelo\" e de neuropatias por compressão."],
  origin: "Cabeça umeral: epicôndilo medial. Cabeça ulnar: olécrano e borda posterior da ulna.",
  insertion: "Pisiforme, hamato e base do 5º metacarpal.",
  nerve: "Nervo ulnar (C8–T1).",
  artery: "Artéria ulnar.",
});

muscle3d("extensor_carpi_radialis_longus", "forearm", "Músculo extensor radial longo do carpo", "Musculus extensor carpi radialis longus", "Extensor carpi radialis longus", {
  summary: "Músculo superficial da face lateral e posterior do antebraço, ao lado do braquiorradial. Atua com o extensor radial curto do carpo.",
  action: ["Estende o punho.", "Faz o desvio radial da mão."],
  clinical: ["Os extensores do punho, sobretudo o extensor radial curto, estão envolvidos na epicondilite lateral (\"cotovelo de tenista\")."],
  origin: "Crista supracondilar lateral do úmero.",
  insertion: "Face dorsal da base do 2º metacarpal.",
  nerve: "Nervo radial (C6–C7).",
  artery: "Artéria radial e artéria recorrente radial.",
});

/* =====================================================================
   NECK: MUSCLES
   ===================================================================== */

muscle3d("sternocleidomastoid", "neck", "Músculo esternocleidomastóideo", "Musculus sternocleidomastoideus", "Sternocleidomastoid", {
  summary: "Músculo grande e superficial, que corre em diagonal pela lateral do pescoço, do esterno e da clavícula até o osso temporal. Divide o pescoço nos trígonos anterior e posterior.",
  action: [
    "Quando contrai de um lado só, inclina a cabeça para o mesmo lado e gira o rosto para o lado oposto.",
    "Quando contraem os dois, flexionam o pescoço e ajudam na inspiração forçada.",
  ],
  clinical: [
    "O torcicolo congênito é causado pelo encurtamento ou fibrose do músculo, e a cabeça fica inclinada para o lado afetado.",
    "Sua borda anterior é referência para palpar o pulso da artéria carótida comum e para acessos cirúrgicos ao pescoço.",
    "O teste do nervo acessório compara a força de girar a cabeça contra resistência.",
  ],
  origin: "Cabeça esternal: manúbrio do esterno. Cabeça clavicular: terço medial da clavícula.",
  insertion: "Processo mastoide do osso temporal e linha nucal superior.",
  nerve: "Nervo acessório (NC XI), com ramos de C2–C3 para a propriocepção.",
  artery: "Artérias occipital, auricular posterior e tireóidea superior.",
});

muscle3d("scalenes", "neck", "Músculos escalenos", "Musculi scaleni", "Scalene muscles", {
  summary: "Três músculos (anterior, médio e posterior) que descem da lateral das vértebras cervicais até as duas primeiras costelas. A artéria subclávia e o plexo braquial passam entre o anterior e o médio.",
  action: [
    "Elevam as duas primeiras costelas na inspiração (músculos acessórios da respiração).",
    "Inclinam o pescoço para o mesmo lado e o flexionam.",
  ],
  clinical: [
    "Na síndrome do escaleno (um tipo de desfiladeiro torácico), o plexo braquial e a artéria subclávia são comprimidos entre o escaleno anterior e o médio, com dor e formigamento no braço.",
    "O nervo frênico desce sobre a face anterior do escaleno anterior e é um ponto de referência.",
    "Os escalenos trabalham mais em quem tem doença pulmonar obstrutiva e respira com esforço.",
  ],
  origin: "Processos transversos das vértebras cervicais (anterior: C3–C6; médio: C2–C7; posterior: C5–C7).",
  insertion: "Primeira costela (anterior e médio) e segunda costela (posterior).",
  nerve: "Ramos ventrais de C3 a C8.",
  artery: "Artéria cervical ascendente e artéria cervical profunda.",
});

/* =====================================================================
   BONES: TRUNK, SHOULDER, ARM AND HAND
   ===================================================================== */

bone3d("sternum", "Esterno", "Sternum", "Sternum", {
  summary: "Osso plano e alongado no meio do tórax, formado por três partes: manúbrio, corpo e processo xifoide. A malha mostra as três.",
  action: [
    "Protege o coração e os grandes vasos.",
    "Recebe as cartilagens das costelas 1 a 7 e a clavícula.",
    "Contém medula óssea vermelha, acessível em punções.",
  ],
  clinical: [
    "O ângulo do esterno (de Louis), entre o manúbrio e o corpo, fica na altura da 2ª costela e serve de referência para contar as costelas e localizar a carina da traqueia.",
    "Nas compressões torácicas da ressuscitação, aplica-se a força na metade inferior do esterno.",
  ],
  facts: [
    ["Partes", "Manúbrio, corpo e processo xifoide"],
    ["Articula-se com", "Clavículas e cartilagens costais 1 a 7"],
  ],
});

bone3d("ribs", "Costelas", "Costae", "Ribs", {
  summary: "Doze pares de ossos curvos que formam a caixa torácica, junto com as vértebras torácicas e o esterno. A malha mostra as doze de um lado.",
  action: [
    "Protegem o coração, os pulmões e parte do fígado e do baço.",
    "Movem-se na respiração, aumentando e diminuindo o volume do tórax.",
    "Dão inserção a músculos do tórax, do pescoço, do dorso e do abdome.",
  ],
  clinical: [
    "As fraturas de costela são comuns em traumas e causam dor ao respirar. As costelas médias (5 a 9) são as mais atingidas.",
    "Várias costelas fraturadas em dois pontos podem soltar um segmento da parede (tórax instável).",
    "Fraturas das costelas inferiores podem lesar o baço ou o fígado.",
  ],
  facts: [
    ["Quantidade", "12 pares"],
    ["Verdadeiras", "1 a 7 (ligam-se direto ao esterno)"],
    ["Falsas", "8 a 10 (ligam-se pela cartilagem da costela acima)"],
    ["Flutuantes", "11 e 12 (não chegam ao esterno)"],
  ],
});

bone3d("costal_cartilages", "Cartilagens costais", "Cartilagines costales", "Costal cartilages", {
  summary: "Barras de cartilagem hialina que prolongam as costelas na frente e as ligam ao esterno. Dão elasticidade ao tórax.",
  action: ["Permitem que a caixa torácica se expanda na inspiração.", "Amortecem impactos sobre o tórax."],
  clinical: [
    "A costocondrite causa dor na junção entre as costelas e as cartilagens, às vezes confundida com dor cardíaca. Quando há inchaço local, chama-se síndrome de Tietze.",
    "Com a idade, as cartilagens podem calcificar e tornam o tórax mais rígido.",
  ],
  facts: [
    ["Mostradas no modelo", "1ª a 7ª, que se ligam ao esterno"],
    ["Material", "Cartilagem hialina"],
  ],
});

bone3d("cervical_vertebrae", "Vértebras cervicais", "Vertebrae cervicales", "Cervical vertebrae", {
  summary: "As sete vértebras do pescoço (C1 a C7). A primeira (atlas) sustenta o crânio e a segunda (áxis) permite girar a cabeça. As demais têm forame transverso, por onde passa a artéria vertebral.",
  action: [
    "Sustentam o crânio e dão ampla mobilidade ao pescoço.",
    "Protegem a medula espinal cervical.",
    "O atlas permite o sinal de \"sim\" (flexão e extensão), e o áxis, o sinal de \"não\" (rotação).",
  ],
  clinical: [
    "Fraturas do atlas (de Jefferson) e do áxis (do enforcado) são lesões graves por trauma.",
    "A lesão da medula cervical pode causar tetraplegia, e acima de C3–C5 compromete a respiração (o nervo frênico vem de C3 a C5).",
    "A C7 é chamada de vértebra proeminente: seu processo espinhoso é o mais visível e palpável na base do pescoço.",
  ],
  facts: [
    ["Quantidade", "7 (C1 a C7)"],
    ["Particularidades", "C1 (atlas) sem corpo; C2 (áxis) com o dente (processo odontoide)"],
  ],
});

bone3d("thoracic_vertebrae", "Vértebras torácicas", "Vertebrae thoracicae", "Thoracic vertebrae", {
  summary: "As doze vértebras do dorso (T1 a T12). Cada uma se articula com um par de costelas, e por isso a coluna torácica é a menos móvel.",
  action: [
    "Dão apoio às costelas e formam a parede posterior do tórax.",
    "Protegem a medula espinal torácica.",
    "Aumentam de tamanho de cima para baixo, acompanhando a carga que suportam.",
  ],
  clinical: [
    "A escoliose e a cifose (\"corcunda\") afetam sobretudo a coluna torácica.",
    "As fraturas por compressão são comuns na osteoporose, em especial na transição toracolombar (T12 e L1).",
    "A herpes-zóster costuma aparecer em uma faixa de pele (dermátomo) ao longo de uma costela.",
  ],
  facts: [
    ["Quantidade", "12 (T1 a T12)"],
    ["Articulações com as costelas", "Fóveas costais no corpo e nos processos transversos"],
  ],
});

bone3d("lumbar_vertebrae", "Vértebras lombares", "Vertebrae lumbales", "Lumbar vertebrae", {
  summary: "As cinco vértebras da região lombar (L1 a L5). São as maiores e mais robustas, porque suportam a maior parte do peso do tronco.",
  action: [
    "Sustentam o peso da parte superior do corpo.",
    "Permitem flexão, extensão e flexão lateral do tronco.",
    "Protegem a cauda equina, que desce abaixo do nível de L1–L2.",
  ],
  clinical: [
    "A lombalgia é uma das queixas mais comuns em saúde. A hérnia de disco ocorre com mais frequência em L4–L5 e L5–S1 e pode comprimir uma raiz nervosa (ciática).",
    "A punção lombar é feita abaixo de L2, entre L3 e L4 ou L4 e L5, para evitar a medula espinal.",
    "A espondilolistese é o deslizamento de uma vértebra sobre a outra, com frequência de L5 sobre o sacro.",
  ],
  facts: [
    ["Quantidade", "5 (L1 a L5)"],
    ["Término da medula espinal", "Em geral, entre L1 e L2"],
  ],
});

bone3d("clavicle", "Clavícula", "Clavicula", "Clavicle", {
  summary: "Osso longo em forma de S itálico que liga o esqueleto do tronco ao membro superior. É o único osso que conecta o ombro ao esterno.",
  action: [
    "Mantém a escápula afastada do tórax e permite a amplitude do braço.",
    "Transmite forças do membro superior ao tronco.",
    "Protege os vasos e os nervos que passam sob ela (artéria e veia subclávias, plexo braquial).",
  ],
  clinical: [
    "É um dos ossos mais fraturados, em geral no terço médio, por queda sobre o ombro ou o braço estendido.",
    "A luxação acromioclavicular (\"separação do ombro\") é comum em quedas e esportes de contato.",
  ],
  facts: [
    ["Articulações", "Esternoclavicular e acromioclavicular"],
    ["Pontos de referência", "Extremidades esternal e acromial"],
  ],
});

bone3d("scapula", "Escápula", "Scapula", "Scapula", {
  summary: "Osso plano e triangular, na parte posterior e superior do tórax (\"omoplata\"). Possui a espinha, o acrômio, o processo coracoide e a cavidade glenoidal, que recebe a cabeça do úmero.",
  action: [
    "Forma a base móvel do ombro e dá inserção a 17 músculos.",
    "Sua cavidade glenoidal articula-se com o úmero (articulação do ombro).",
    "Desliza sobre o tórax e acompanha todo movimento do braço.",
  ],
  clinical: [
    "A escápula alada indica fraqueza do serrátil anterior (nervo torácico longo) ou, mais raramente, do trapézio ou dos romboides.",
    "Fraturas são raras e exigem trauma importante, o que justifica procurar lesões associadas nas costelas e no pulmão.",
  ],
  facts: [
    ["Pontos de referência", "Espinha, acrômio, processo coracoide, cavidade glenoidal"],
    ["Articulações", "Úmero (glenoumeral) e clavícula (acromioclavicular)"],
  ],
});

bone3d("humerus", "Úmero", "Humerus", "Humerus", {
  summary: "O osso do braço. Tem a cabeça, que se encaixa na escápula, o colo anatômico e o colo cirúrgico, o sulco do nervo radial na diáfise e os epicôndilos medial e lateral perto do cotovelo.",
  action: [
    "Dá estrutura ao braço e transmite as forças entre o ombro e o antebraço.",
    "Dá inserção a músculos do ombro, do tórax, do braço e do antebraço.",
  ],
  clinical: [
    "Fratura do colo cirúrgico: risco de lesão do nervo axilar.",
    "Fratura da diáfise: risco de lesão do nervo radial (mão caída).",
    "Fratura supracondilar, comum em crianças que caem sobre a mão: risco para a artéria braquial e o nervo mediano.",
    "A \"funny bone\" é o ponto onde o nervo ulnar passa atrás do epicôndilo medial.",
  ],
  facts: [
    ["Pontos de referência", "Cabeça, tubérculos maior e menor, sulco do nervo radial, epicôndilos"],
    ["Articula-se com", "Escápula, rádio e ulna"],
  ],
});

bone3d("radius", "Rádio", "Radius", "Radius", {
  summary: "O osso lateral do antebraço, do lado do polegar. É mais largo embaixo (no punho) e mais estreito em cima (no cotovelo), o oposto da ulna.",
  action: [
    "Forma a maior parte da articulação do punho, com os ossos do carpo.",
    "Gira ao redor da ulna na pronação e na supinação do antebraço.",
  ],
  clinical: [
    "A fratura da extremidade distal (de Colles) é a fratura do antebraço mais comum, por queda sobre a mão espalmada, sobretudo em idosos com osteoporose.",
    "A fratura da cabeça do rádio ocorre em quedas sobre a mão com o cotovelo estendido.",
    "O pulso radial é palpado sobre a extremidade distal do rádio.",
  ],
  facts: [
    ["Pontos de referência", "Cabeça, tuberosidade, processo estiloide"],
    ["Articula-se com", "Úmero, ulna e escafoide e semilunar"],
  ],
});

bone3d("ulna", "Ulna", "Ulna", "Ulna", {
  summary: "O osso medial do antebraço, do lado do dedo mínimo. É mais largo em cima, onde forma o cotovelo com o olécrano e a incisura troclear.",
  action: [
    "Forma a articulação do cotovelo (com o úmero) e dá estabilidade ao antebraço.",
    "Serve de eixo para a rotação do rádio na pronação e na supinação.",
  ],
  clinical: [
    "A fratura de Monteggia associa a fratura da ulna à luxação da cabeça do rádio.",
    "O olécrano é um ponto subcutâneo, sujeito a bursite e fraturas por queda sobre o cotovelo.",
    "O nervo ulnar contorna o epicôndilo medial e passa pelo túnel cubital, junto ao osso.",
  ],
  facts: [
    ["Pontos de referência", "Olécrano, incisura troclear, processo coronoide, processo estiloide"],
    ["Articula-se com", "Úmero, rádio e disco articular do punho"],
  ],
});

bone3d("carpals", "Ossos do carpo", "Ossa carpi", "Carpal bones", {
  summary: "Oito pequenos ossos em duas fileiras que formam o punho: escafoide, semilunar, piramidal e pisiforme (proximal); trapézio, trapezoide, capitato e hamato (distal).",
  action: [
    "Dão ao punho grande mobilidade e transmitem a carga entre a mão e o antebraço.",
    "Formam, com o retináculo dos flexores, o túnel do carpo, por onde passam os tendões flexores e o nervo mediano.",
  ],
  clinical: [
    "O escafoide é o osso do carpo mais fraturado, por queda sobre a mão espalmada. Pode não aparecer na radiografia inicial e tem risco de necrose avascular, porque a irrigação chega pelo polo distal.",
    "A síndrome do túnel do carpo é a compressão do nervo mediano, com formigamento nos três primeiros dedos.",
    "O hâmulo do hamato pode fraturar em golpes de taco ou raquete.",
  ],
  facts: [
    ["Quantidade", "8 por lado"],
    ["Fileira proximal", "Escafoide, semilunar, piramidal, pisiforme"],
    ["Fileira distal", "Trapézio, trapezoide, capitato, hamato"],
  ],
});

bone3d("metacarpals", "Ossos metacarpais", "Ossa metacarpi", "Metacarpal bones", {
  summary: "Cinco ossos longos da palma da mão, numerados de 1 (do polegar) a 5 (do dedo mínimo). O primeiro é o mais curto e o mais móvel.",
  action: ["Formam o esqueleto da palma e transmitem as forças dos dedos ao carpo.", "Dão inserção aos músculos intrínsecos da mão."],
  clinical: ["A fratura do colo do 5º metacarpal (\"fratura do boxeador\") ocorre ao socar uma superfície dura.", "A fratura da base do 1º metacarpal (de Bennett) envolve a articulação do polegar."],
  facts: [
    ["Quantidade", "5 por lado"],
    ["Articulam-se com", "Ossos do carpo (atrás) e falanges proximais (na frente)"],
  ],
});

bone3d("hand_phalanges", "Falanges da mão", "Ossa digitorum manus", "Phalanges of the hand", {
  summary: "Os ossos dos dedos da mão. O polegar tem duas falanges (proximal e distal) e cada um dos outros quatro dedos tem três (proximal, média e distal).",
  action: ["Permitem a preensão, a pinça e os movimentos finos da mão.", "Recebem os tendões flexores e extensores dos dedos."],
  clinical: ["Fraturas de falange são comuns em esportes e acidentes de trabalho.", "O dedo em martelo (ruptura do extensor na falange distal) e o dedo em gatilho (tendão flexor travado) são lesões frequentes."],
  facts: [
    ["Total", "14 por mão"],
    ["Polegar", "2 falanges"],
    ["Dedos 2 a 5", "3 falanges cada"],
  ],
});

/* =====================================================================
   SKULL
   ===================================================================== */

bone3d("frontal_bone", "Osso frontal", "Os frontale", "Frontal bone", {
  summary: "Forma a fronte e o teto das órbitas. Contém os seios frontais.",
  action: ["Protege a parte anterior do encéfalo.", "Forma parte do teto das órbitas e das fossas nasais."],
  clinical: ["A sinusite frontal causa dor acima das sobrancelhas, pior ao inclinar a cabeça.", "Traumas na fronte podem fraturar a parede dos seios frontais."],
  facts: [["Articula-se com", "Parietais (sutura coronal), esfenoide, etmoide, nasais, maxilas e zigomáticos"]],
});

bone3d("parietal_bone", "Osso parietal", "Os parietale", "Parietal bone", {
  summary: "Osso plano e côncavo, em par, que forma a maior parte do teto e das laterais do crânio.",
  action: ["Protege o encéfalo.", "Suas faces internas têm sulcos por onde passam os ramos da artéria meníngea média."],
  clinical: ["O ptério, junção do frontal, parietal, temporal e esfenoide, é fino. Uma fratura ali pode romper a artéria meníngea média e causar hematoma epidural."],
  facts: [["Suturas", "Sagital, coronal, lambdóidea e escamosa"]],
});

bone3d("occipital_bone", "Osso occipital", "Os occipitale", "Occipital bone", {
  summary: "Forma a parte posterior e inferior do crânio, incluindo o forame magno, por onde passa a medula espinal.",
  action: ["Protege o cerebelo e a parte posterior do cérebro.", "Articula-se com o atlas pelos côndilos occipitais."],
  clinical: ["Na hipertensão intracraniana grave, as tonsilas do cerebelo podem herniar pelo forame magno e comprimir o tronco encefálico.", "A protuberância occipital externa é um ponto de referência palpável na base do crânio."],
  facts: [["Estruturas", "Forame magno, côndilos occipitais, protuberância occipital externa"]],
});

bone3d("temporal_bone", "Osso temporal", "Os temporale", "Temporal bone", {
  summary: "Osso complexo na lateral e na base do crânio. Abriga o ouvido (médio e interno) e forma o processo mastoide, o processo estiloide e parte da articulação temporomandibular.",
  action: ["Protege o ouvido e os lobos temporais.", "Dá inserção ao esternocleidomastóideo (processo mastoide) e a músculos da língua e da faringe (processo estiloide)."],
  clinical: ["A fratura da base do crânio pode causar equimose atrás da orelha (sinal de Battle) e saída de sangue ou líquor pelo ouvido.", "A mastoidite é a complicação de uma otite média não tratada, com infecção das células mastóideas."],
  facts: [["Partes", "Escamosa, timpânica, mastóidea, petrosa e processo estiloide"]],
});

bone3d("sphenoid_bone", "Osso esfenoide", "Os sphenoidale", "Sphenoid bone", {
  summary: "Osso em forma de morcego no centro da base do crânio. Articula-se com quase todos os outros ossos do crânio. Na sela turca fica a hipófise.",
  action: ["Sustenta a hipófise e abriga o seio esfenoidal.", "Forma partes das órbitas e da fossa média do crânio."],
  clinical: ["Tumores da hipófise podem ser operados por via transesfenoidal, pelo nariz.", "O canal óptico, nesse osso, dá passagem ao nervo óptico."],
  facts: [["Estruturas", "Sela turca, asas maior e menor, processos pterigoides"]],
});

bone3d("mandible", "Mandíbula", "Mandibula", "Mandible", {
  summary: "O osso da parte inferior da face e o único osso móvel do crânio. Tem o corpo, que sustenta os dentes, e os ramos, que se articulam com o osso temporal.",
  action: ["Permite mastigar, falar e abrir a boca.", "Dá inserção aos músculos da mastigação."],
  clinical: ["As fraturas da mandíbula costumam ocorrer em mais de um ponto, por exemplo no colo do côndilo e no corpo.", "A luxação da articulação temporomandibular pode ocorrer em bocejos amplos, com a boca travada aberta.", "O nervo alveolar inferior, que passa no canal da mandíbula, é anestesiado em procedimentos dentários."],
  facts: [["Articula-se com", "Osso temporal (articulação temporomandibular)"], ["Pontos de referência", "Côndilo, ramo, ângulo, corpo, mento"]],
});

bone3d("maxilla", "Maxila", "Maxilla", "Maxilla", {
  summary: "Osso da face, em par, que forma o maxilar superior, parte do palato duro, da órbita e da cavidade nasal. Contém o seio maxilar.",
  action: ["Sustenta os dentes superiores.", "Separa a boca do nariz (palato duro) e forma o seio maxilar."],
  clinical: ["As fraturas de Le Fort classificam as fraturas do terço médio da face.", "A sinusite maxilar causa dor na bochecha e pode ser confundida com dor de dente."],
  facts: [["Estruturas", "Processo alveolar, processo palatino, seio maxilar"]],
});

bone3d("zygomatic_bone", "Osso zigomático", "Os zygomaticum", "Zygomatic bone", {
  summary: "Osso da \"maçã do rosto\", em par. Forma o contorno da bochecha, parte da parede lateral e do assoalho da órbita e o arco zigomático.",
  action: ["Dá proeminência à face.", "Protege o olho lateralmente e dá inserção ao músculo masseter."],
  clinical: ["A fratura do complexo zigomático (em geral por soco ou queda) causa achatamento da bochecha, dor ao abrir a boca e, às vezes, visão dupla."],
  facts: [["Articula-se com", "Frontal, maxila, temporal e esfenoide"]],
});
