// Atlas content. The key of each structure is the UBERON ID already embedded
// in the SVGs (e.g. UBERON_0000948 = heart). The text values stay in
// Brazilian Portuguese because they are shown to users.
//
// Fields of each structure:
//   namePt, nameEn  name in Portuguese and in English
//   system          system (key of SYSTEMS_2D)
//   view            preferred view: "body" or "brain"
//   summary         opening paragraph
//   howItWorks      list of points about how it works
//   clinical        list of points about diseases and exams
//   data            [label, value] reference pairs (adult, approximate values)
//   terms           key vocabulary (optional)
//   openView        view to open from the summary tab (optional)

export const SYSTEMS_2D = {
  nervous: { name: "Sistema nervoso", color: "#7b5a46" },
  cardiovascular: { name: "Sistema cardiovascular", color: "#9a3a2e" },
  respiratory: { name: "Sistema respiratório", color: "#c27c63" },
  digestive: { name: "Sistema digestório", color: "#b98a3e" },
  endocrine: { name: "Sistema endócrino", color: "#c0642f" },
  urinary: { name: "Sistema urinário", color: "#a1565a" },
  reproductive: { name: "Sistema reprodutor", color: "#b88b7a" },
  lymphatic: { name: "Linfático e imune", color: "#8a8a4c" },
  musculoskeletal: { name: "Musculoesquelético", color: "#bfa987" },
  senses: { name: "Órgãos dos sentidos", color: "#b07f4f" },
  integumentary: { name: "Sistema tegumentar", color: "#d1ad8c" },
  tissues: { name: "Tecidos gerais", color: "#a89580" },
};

export const STRUCTURES_2D = {};

function def(id, namePt, nameEn, system, view, content) {
  STRUCTURES_2D[id] = { id, namePt, nameEn, system, view, ...content };
}

/* =====================================================================
   CARDIOVASCULAR
   ===================================================================== */

def("UBERON_0000948", "Coração", "heart", "cardiovascular", "body", {
  summary:
    "Órgão muscular oco, do tamanho aproximado de um punho fechado, situado no mediastino médio, levemente à esquerda da linha média. Funciona como uma bomba dupla: o lado direito envia sangue aos pulmões e o lado esquerdo o distribui para o resto do corpo.",
  howItWorks: [
    "Quatro câmaras: os átrios direito e esquerdo recebem o sangue; os ventrículos direito e esquerdo o ejetam.",
    "Quatro valvas (tricúspide, pulmonar, mitral e aórtica) garantem que o sangue flua em um único sentido.",
    "O nó sinoatrial, no átrio direito, gera o impulso elétrico que dita o ritmo. O sinal passa pelo nó atrioventricular e pelo feixe de His até os ventrículos.",
    "Em repouso, bombeia cerca de 5 litros de sangue por minuto (débito cardíaco).",
    "O próprio músculo cardíaco (miocárdio) é nutrido pelas artérias coronárias, que saem da base da aorta.",
  ],
  clinical: [
    "Infarto agudo do miocárdio: obstrução de uma artéria coronária, em geral por placa de aterosclerose com trombo, que leva à morte de parte do músculo.",
    "Insuficiência cardíaca: o coração não bombeia o suficiente para as necessidades do corpo.",
    "Arritmias, como a fibrilação atrial, e doenças valvares (estenose e regurgitação).",
    "Exames comuns: eletrocardiograma (ECG), ecocardiograma e cateterismo cardíaco.",
  ],
  data: [
    ["Peso (adulto)", "250 a 350 g"],
    ["Frequência em repouso", "60 a 100 bpm"],
    ["Batimentos por dia", "cerca de 100 mil"],
    ["Débito cardíaco em repouso", "≈ 5 L/min"],
    ["Câmaras / valvas", "4 / 4"],
    ["Localização", "Mediastino médio"],
  ],
  terms: ["miocárdio", "pericárdio", "sístole", "diástole"],
});

def("UBERON_0002084", "Ventrículo esquerdo", "left ventricle", "cardiovascular", "body", {
  summary:
    "Câmara de parede mais espessa do coração. Ejeta o sangue oxigenado pela valva aórtica para a aorta e daí para todo o corpo.",
  howItWorks: [
    "Gera a pressão que mantém a circulação sistêmica, por isso sua parede é cerca de três vezes mais espessa que a do ventrículo direito.",
    "Enche-se durante a diástole, vindo do átrio esquerdo pela valva mitral.",
  ],
  clinical: [
    "A fração de ejeção (percentual de sangue ejetado a cada batimento) normal fica em torno de 55 a 70%. Valores baixos indicam insuficiência cardíaca.",
    "A hipertensão de longa data pode causar hipertrofia do ventrículo esquerdo.",
  ],
  data: [["Fração de ejeção normal", "≈ 55 a 70%"]],
});

def("UBERON_0002079", "Átrio esquerdo", "left atrium", "cardiovascular", "body", {
  summary:
    "Câmara que recebe o sangue oxigenado vindo dos pulmões pelas quatro veias pulmonares e o envia ao ventrículo esquerdo.",
  howItWorks: ["Atua como reservatório e como bomba auxiliar, contribuindo com parte do enchimento final do ventrículo."],
  clinical: [
    "Fibrilação atrial: o átrio perde a contração organizada, o que favorece a formação de coágulos e aumenta o risco de AVC.",
  ],
});

def("UBERON_0006618", "Apêndice atrial", "atrial appendage", "cardiovascular", "body", {
  summary:
    "Pequena bolsa em forma de orelha que se projeta do átrio. O apêndice atrial esquerdo é o mais estudado.",
  howItWorks: ["Aumenta a capacidade do átrio e participa da regulação do volume de sangue."],
  clinical: [
    "Na fibrilação atrial, a maioria dos coágulos se forma no apêndice atrial esquerdo. Por isso ele pode ser fechado por dispositivo ou cirurgia em casos selecionados.",
  ],
});

def("UBERON_0002135", "Valva mitral", "mitral valve", "cardiovascular", "body", {
  summary:
    "Valva de duas cúspides entre o átrio esquerdo e o ventrículo esquerdo. Abre na diástole e fecha na sístole.",
  howItWorks: ["Impede que o sangue volte ao átrio quando o ventrículo se contrai."],
  clinical: [
    "Estenose mitral (valva estreitada, historicamente ligada à febre reumática), prolapso e regurgitação mitral. O sopro cardíaco é um sinal comum.",
  ],
});

def("UBERON_0002134", "Valva tricúspide", "tricuspid valve", "cardiovascular", "body", {
  summary: "Valva de três cúspides entre o átrio direito e o ventrículo direito.",
  howItWorks: ["Evita o refluxo do sangue para o átrio direito durante a contração do ventrículo."],
  clinical: ["A regurgitação tricúspide é comum em doenças que dilatam o ventrículo direito."],
});

def("UBERON_0002146", "Valva pulmonar", "pulmonary valve", "cardiovascular", "body", {
  summary:
    "Valva semilunar entre o ventrículo direito e o tronco da artéria pulmonar, que leva o sangue aos pulmões.",
  howItWorks: ["Abre na sístole do ventrículo direito e fecha em seguida, evitando que o sangue retorne."],
  clinical: ["A estenose pulmonar é uma das cardiopatias congênitas mais frequentes."],
});

def("UBERON_0000947", "Aorta", "aorta", "cardiovascular", "body", {
  summary:
    "Maior artéria do corpo. Sai do ventrículo esquerdo, forma um arco e desce pelo tórax e abdome, distribuindo sangue oxigenado por seus ramos.",
  howItWorks: [
    "Suas paredes elásticas se distendem na sístole e retraem na diástole, mantendo o fluxo contínuo.",
    "Do arco saem o tronco braquiocefálico, a carótida comum esquerda e a subclávia esquerda.",
  ],
  clinical: [
    "Aneurisma de aorta: dilatação da parede que pode se romper.",
    "Dissecção aórtica: ruptura da camada interna, uma emergência com dor intensa e súbita.",
  ],
  data: [["Diâmetro (adulto)", "≈ 2,5 a 3,5 cm"]],
});

def("UBERON_0001621", "Artéria coronária", "coronary artery", "cardiovascular", "body", {
  summary:
    "Artérias que nascem na base da aorta e irrigam o músculo cardíaco. As principais são a coronária direita e a esquerda, que se divide em descendente anterior e circunflexa.",
  howItWorks: ["O fluxo da coronária esquerda ocorre sobretudo na diástole, quando o músculo está relaxado e não comprime os vasos."],
  clinical: [
    "Doença arterial coronariana: placas de gordura estreitam o vaso e causam angina ou infarto.",
    "Tratamentos incluem medicamentos, angioplastia com stent e cirurgia de revascularização.",
  ],
});

/* =====================================================================
   RESPIRATORY
   ===================================================================== */

def("UBERON_0002048", "Pulmão", "lung", "respiratory", "body", {
  summary:
    "Par de órgãos esponjosos no tórax onde o ar atmosférico troca gases com o sangue. O pulmão direito tem três lobos e o esquerdo dois, porque divide espaço com o coração.",
  howItWorks: [
    "O ar desce pela traqueia, brônquios e bronquíolos até os alvéolos.",
    "Nos alvéolos, o oxigênio passa para o sangue e o gás carbônico faz o caminho inverso, por difusão.",
    "A inspiração depende sobretudo da contração do diafragma, que aumenta o volume do tórax.",
    "Também ajuda a regular o pH do sangue ao eliminar CO₂ e filtra pequenos coágulos da circulação.",
  ],
  clinical: [
    "Asma e DPOC: doenças obstrutivas que dificultam a saída do ar. O tabagismo é a principal causa da DPOC.",
    "Pneumonia: infecção dos alvéolos. Embolia pulmonar: coágulo que obstrui um ramo da artéria pulmonar.",
    "O câncer de pulmão é uma das principais causas de morte por câncer no mundo.",
    "Exames: radiografia de tórax, tomografia e espirometria.",
  ],
  data: [
    ["Capacidade pulmonar total", "≈ 6 L"],
    ["Alvéolos", "300 a 500 milhões"],
    ["Frequência em repouso", "12 a 20 /min"],
    ["Lobos", "3 (direito) e 2 (esquerdo)"],
    ["Peso do par", "≈ 1 kg"],
  ],
  terms: ["alvéolo", "pleura", "hematose", "surfactante"],
});

def("UBERON_0003126", "Traqueia", "trachea", "respiratory", "body", {
  summary:
    "Tubo flexível que leva o ar da laringe até os brônquios. Sua parede tem anéis de cartilagem em forma de C, que a mantêm aberta.",
  howItWorks: [
    "O epitélio ciliado e as células produtoras de muco formam a escada mucociliar, que leva partículas e microrganismos de volta para a garganta.",
    "A parte posterior, sem cartilagem, é feita de músculo liso e encosta no esôfago, permitindo a passagem do alimento.",
    "Divide-se em brônquios principais na carina.",
  ],
  clinical: [
    "Obstrução por corpo estranho é uma emergência (manobra de Heimlich).",
    "Intubação e traqueostomia dão acesso direto à via aérea quando necessário.",
  ],
  data: [
    ["Comprimento", "≈ 10 a 12 cm"],
    ["Diâmetro", "≈ 2 cm"],
    ["Anéis de cartilagem", "16 a 20"],
  ],
});

def("UBERON_0002185", "Brônquio", "bronchus", "respiratory", "body", {
  summary: "Ramos da traqueia que levam o ar a cada pulmão e se subdividem em brônquios menores e bronquíolos.",
  howItWorks: ["Conduzem, aquecem e umidificam o ar. A musculatura lisa de sua parede controla o calibre."],
  clinical: [
    "O brônquio principal direito é mais curto, largo e vertical, por isso corpos estranhos aspirados vão mais para o lado direito.",
    "Asma e bronquite envolvem inflamação e estreitamento dos brônquios.",
  ],
});

def("UBERON_0001103", "Diafragma", "diaphragm", "respiratory", "body", {
  summary:
    "Músculo em forma de cúpula que separa o tórax do abdome. É o principal músculo da inspiração.",
  howItWorks: [
    "Ao contrair, o diafragma desce e aumenta o volume do tórax, puxando o ar para dentro.",
    "É inervado pelo nervo frênico, que nasce nas raízes C3, C4 e C5 da medula cervical.",
    "Também ajuda a aumentar a pressão abdominal na tosse, na defecação e no parto.",
  ],
  clinical: [
    "Soluço: contração involuntária e repetida do diafragma.",
    "Hérnia de hiato: parte do estômago sobe para o tórax por uma abertura do diafragma.",
    "Lesões da medula cervical alta podem exigir ventilação mecânica.",
  ],
});

def("UBERON_0000977", "Pleura", "pleura", "respiratory", "body", {
  summary:
    "Membrana dupla que reveste os pulmões (pleura visceral) e a parede interna do tórax (pleura parietal), com uma fina camada de líquido entre elas.",
  howItWorks: ["O líquido pleural lubrifica o deslizamento dos pulmões durante a respiração e mantém os folhetos unidos."],
  clinical: [
    "Pleurite (inflamação), derrame pleural (excesso de líquido) e pneumotórax (ar no espaço pleural, que pode colapsar o pulmão).",
  ],
});

def("UBERON_0000004", "Nariz", "nose", "respiratory", "body", {
  summary: "Entrada das vias aéreas e sede do olfato.",
  howItWorks: [
    "Aquece, umidifica e filtra o ar que entra.",
    "O epitélio olfatório, no teto da cavidade nasal, detecta odores e os envia ao nervo olfatório (I par craniano).",
  ],
  clinical: ["Rinite, sinusite, epistaxe (sangramento nasal) e perda do olfato (anosmia)."],
});

def("UBERON_0001706", "Septo nasal", "nasal septum", "respiratory", "body", {
  summary: "Parede de cartilagem e osso que divide a cavidade nasal em duas narinas.",
  howItWorks: ["Direciona o fluxo de ar e dá sustentação ao nariz."],
  clinical: ["O desvio de septo é comum e pode causar obstrução nasal e ronco."],
});

def("UBERON_0001728", "Nasofaringe", "nasopharynx", "respiratory", "body", {
  summary: "Parte superior da faringe, atrás da cavidade nasal. Liga o nariz à orofaringe.",
  howItWorks: ["Recebe a abertura da tuba auditiva, que equaliza a pressão do ouvido médio.", "Abriga as adenoides."],
  clinical: ["Adenoides aumentadas em crianças podem obstruir a passagem do ar e favorecer otites."],
});

/* =====================================================================
   DIGESTIVE
   ===================================================================== */

def("UBERON_0002107", "Fígado", "liver", "digestive", "body", {
  summary:
    "Maior glândula e maior órgão interno do corpo, no quadrante superior direito do abdome, protegido pelas costelas. Recebe sangue de duas fontes e funciona como uma central metabólica.",
  howItWorks: [
    "Metaboliza carboidratos, lipídios e proteínas e armazena glicogênio, mantendo a glicemia estável entre as refeições.",
    "Produz a bile, que emulsifica as gorduras no intestino.",
    "Sintetiza albumina e a maior parte dos fatores de coagulação.",
    "Neutraliza e elimina substâncias tóxicas e medicamentos (biotransformação).",
    "Tem grande capacidade de regeneração: pode recuperar massa após uma ressecção parcial.",
  ],
  clinical: [
    "Hepatites virais (A, B e C), esteatose hepática (gordura no fígado) e doença hepática alcoólica.",
    "Cirrose: substituição do tecido por fibrose, com hipertensão portal e risco de insuficiência hepática.",
    "Icterícia (pele e olhos amarelados) por excesso de bilirrubina.",
    "Exames: transaminases (TGO/TGP), bilirrubinas e ultrassonografia.",
  ],
  data: [
    ["Peso", "1,4 a 1,6 kg"],
    ["Irrigação", "veia porta (≈ 75%) e artéria hepática (≈ 25%)"],
    ["Fluxo sanguíneo", "≈ 25% do débito cardíaco"],
    ["Unidade funcional", "lóbulo hepático"],
    ["Localização", "Hipocôndrio direito"],
  ],
  terms: ["hepatócito", "bile", "veia porta", "glicogênio"],
});

def("UBERON_0000945", "Estômago", "stomach", "digestive", "body", {
  summary:
    "Bolsa muscular em forma de J entre o esôfago e o duodeno. Armazena o alimento, mistura-o com o suco gástrico e libera o quimo aos poucos para o intestino delgado.",
  howItWorks: [
    "As células parietais secretam ácido clorídrico (HCl) e fator intrínseco, necessário para absorver a vitamina B12.",
    "As células principais liberam pepsinogênio, ativado em pepsina no meio ácido, que inicia a digestão das proteínas.",
    "As células mucosas protegem a parede com uma camada de muco e bicarbonato.",
    "As contrações da musculatura trituram e misturam o conteúdo, e o piloro controla a saída.",
  ],
  clinical: [
    "Gastrite e úlcera péptica, frequentemente associadas à bactéria Helicobacter pylori e ao uso de anti-inflamatórios.",
    "Refluxo gastroesofágico (DRGE): o conteúdo ácido sobe para o esôfago.",
    "Câncer gástrico, associado a H. pylori, dieta e fatores genéticos.",
    "Exame: endoscopia digestiva alta.",
  ],
  data: [
    ["pH do suco gástrico", "≈ 1,5 a 3,5"],
    ["Capacidade", "≈ 50 mL (vazio) a mais de 1 L"],
    ["Esvaziamento de uma refeição", "2 a 4 horas"],
    ["Regiões", "cárdia, fundo, corpo, antro, piloro"],
  ],
  terms: ["quimo", "piloro", "pepsina", "suco gástrico"],
});

def("UBERON_0001264", "Pâncreas", "pancreas", "digestive", "body", {
  summary:
    "Glândula alongada atrás do estômago, com função dupla: exócrina (enzimas digestivas) e endócrina (hormônios que controlam a glicose).",
  howItWorks: [
    "Células acinares liberam amilase, lipase e proteases (como o tripsinogênio) pelo ducto pancreático até o duodeno.",
    "Células dos ductos secretam bicarbonato, que neutraliza o ácido vindo do estômago.",
    "As ilhotas de Langerhans produzem insulina (células beta), glucagon (alfa) e somatostatina (delta).",
    "A insulina reduz a glicemia; o glucagon a eleva.",
  ],
  clinical: [
    "Diabetes mellitus tipo 1 (destruição autoimune das células beta) e tipo 2 (resistência à insulina).",
    "Pancreatite aguda, em geral por cálculos biliares ou álcool.",
    "Câncer de pâncreas, frequentemente diagnosticado tarde.",
    "Exames: glicemia, hemoglobina glicada, amilase e lipase no sangue.",
  ],
  data: [
    ["Comprimento", "12 a 15 cm"],
    ["Peso", "≈ 80 a 100 g"],
    ["Ilhotas de Langerhans", "≈ 1 milhão"],
    ["Posição", "Retroperitoneal"],
  ],
  terms: ["insulina", "glucagon", "ilhota", "ducto pancreático"],
});

def("UBERON_0002108", "Intestino delgado", "small intestine", "digestive", "body", {
  summary:
    "Tubo de vários metros entre o estômago e o intestino grosso, dividido em duodeno, jejuno e íleo. É onde acontece a maior parte da digestão química e da absorção de nutrientes.",
  howItWorks: [
    "O duodeno recebe a bile e o suco pancreático e neutraliza o ácido do estômago.",
    "O jejuno absorve a maior parte de açúcares, aminoácidos e gorduras.",
    "O íleo absorve a vitamina B12 e os sais biliares.",
    "Pregas, vilosidades e microvilosidades ampliam muito a superfície de absorção.",
    "Enzimas da borda em escova, como a lactase, completam a digestão dos açúcares.",
  ],
  clinical: [
    "Doença celíaca (reação ao glúten) e intolerância à lactose (deficiência de lactase).",
    "Doença de Crohn, que pode afetar qualquer segmento e é frequente no íleo.",
    "Obstrução intestinal: dor em cólica, vômitos e distensão.",
  ],
  data: [
    ["Comprimento", "≈ 6 m (varia com o método)"],
    ["Diâmetro", "≈ 2,5 a 3 cm"],
    ["Trânsito", "3 a 5 horas"],
  ],
  terms: ["vilosidade", "jejuno", "quilo"],
});

def("UBERON_0001155", "Intestino grosso (cólon)", "colon", "digestive", "body", {
  summary:
    "Parte final do tubo digestório, com cerca de 1,5 m: ceco, cólons ascendente, transverso, descendente e sigmoide, reto e canal anal. Forma e armazena as fezes.",
  howItWorks: [
    "Absorve água e eletrólitos do conteúdo que chega do intestino delgado.",
    "Abriga trilhões de bactérias (microbiota) que fermentam fibras, produzem ácidos graxos de cadeia curta e vitamina K.",
    "Movimentos de massa levam as fezes ao reto, e a defecação é coordenada pelos esfíncteres.",
  ],
  clinical: [
    "Câncer colorretal: o rastreamento (colonoscopia ou pesquisa de sangue oculto) começa entre 45 e 50 anos, conforme as diretrizes.",
    "Diverticulite, retocolite ulcerativa e síndrome do intestino irritável.",
    "Constipação e diarreia são queixas muito comuns.",
  ],
  data: [
    ["Comprimento", "≈ 1,5 m"],
    ["Trânsito", "≈ 1 a 2 dias"],
  ],
});

def("UBERON_0001153", "Ceco", "caecum", "digestive", "body", {
  summary: "Bolsa que inicia o intestino grosso, na fossa ilíaca direita. Recebe o conteúdo do íleo pela valva ileocecal.",
  howItWorks: ["Dele sai o apêndice vermiforme. Começa ali a absorção de água e a fermentação bacteriana."],
  clinical: ["A inflamação do íleo terminal e do ceco é típica da doença de Crohn."],
});

def("UBERON_0001154", "Apêndice", "appendix", "digestive", "body", {
  summary: "Pequeno tubo em fundo cego, com cerca de 9 cm, preso ao ceco.",
  howItWorks: ["Tem tecido linfoide e pode servir de reservatório para a microbiota intestinal."],
  clinical: [
    "Apendicite aguda: inflamação que causa dor que migra para a fossa ilíaca direita, febre e náuseas. O tratamento é cirúrgico.",
  ],
});

def("UBERON_0002116", "Íleo", "ileum", "digestive", "body", {
  summary: "Última porção do intestino delgado, terminando na valva ileocecal.",
  howItWorks: ["Absorve vitamina B12 e sais biliares, que retornam ao fígado (circulação êntero-hepática)."],
  clinical: ["A doença de Crohn costuma afetar o íleo terminal. A ressecção do íleo pode causar deficiência de B12."],
});

def("UBERON_0002114", "Duodeno", "duodenum", "digestive", "body", {
  summary: "Primeira porção do intestino delgado, em forma de C em volta da cabeça do pâncreas.",
  howItWorks: [
    "Recebe o quimo do estômago, a bile e o suco pancreático.",
    "Ali ocorre a absorção de ferro e de cálcio.",
  ],
  clinical: ["Úlcera duodenal, em geral associada ao H. pylori."],
  data: [["Comprimento", "≈ 25 cm"]],
});

def("UBERON_0001052", "Reto", "rectum", "digestive", "body", {
  summary: "Porção final do intestino grosso, antes do canal anal, com cerca de 12 cm.",
  howItWorks: ["Armazena as fezes até a defecação. A distensão da parede desperta a vontade de evacuar."],
  clinical: ["Hemorroidas, fissuras anais e câncer colorretal. O toque retal e a colonoscopia fazem parte da avaliação."],
});

def("UBERON_0002110", "Vesícula biliar", "gall bladder", "digestive", "body", {
  summary: "Bolsa em formato de pera sob o fígado que armazena e concentra a bile.",
  howItWorks: [
    "Com a chegada de gordura ao duodeno, a colecistocinina (CCK) faz a vesícula se contrair e liberar a bile.",
    "A bile é produzida pelo fígado continuamente; a vesícula apenas a armazena.",
  ],
  clinical: [
    "Cálculos biliares (colelitíase): podem causar cólica biliar, colecistite e pancreatite.",
    "A retirada da vesícula (colecistectomia) é uma cirurgia comum, e a pessoa vive normalmente sem ela.",
  ],
  data: [["Capacidade", "≈ 30 a 50 mL"]],
});

def("UBERON_0001043", "Esôfago", "esophagus", "digestive", "body", {
  summary: "Tubo muscular que leva o alimento da faringe ao estômago, atrás da traqueia.",
  howItWorks: [
    "O peristaltismo, uma onda de contração, empurra o bolo alimentar mesmo na posição deitada.",
    "Os esfíncteres esofágicos superior e inferior controlam a entrada e a saída.",
  ],
  clinical: [
    "Doença do refluxo, que pode causar esofagite e esôfago de Barrett.",
    "Acalasia: o esfíncter inferior não relaxa e o alimento fica retido.",
  ],
  data: [["Comprimento", "≈ 25 cm"]],
});

def("UBERON_0007650", "Junção gastroesofágica", "gastroesophageal junction", "digestive", "body", {
  summary: "Transição entre o esôfago e o estômago, onde fica o esfíncter esofágico inferior.",
  howItWorks: ["Evita o refluxo do conteúdo ácido do estômago para o esôfago."],
  clinical: ["O relaxamento inadequado do esfíncter causa refluxo. Alterações crônicas podem levar ao esôfago de Barrett."],
});

def("UBERON_0001723", "Língua", "tongue", "digestive", "body", {
  summary: "Órgão muscular da cavidade oral coberto por papilas gustativas.",
  howItWorks: [
    "Percebe os sabores doce, salgado, azedo, amargo e umami.",
    "Participa da mastigação, da deglutição e da fala. O nervo hipoglosso (XII) comanda seus movimentos.",
  ],
  clinical: ["Glossite, candidíase oral e câncer de língua. Alterações na cor ou lesões que não cicatrizam merecem avaliação."],
});

def("UBERON_0000167", "Cavidade oral", "oral cavity", "digestive", "body", {
  summary: "A boca: início do tubo digestório, com dentes, língua e glândulas salivares.",
  howItWorks: ["A mastigação tritura o alimento e a saliva inicia a digestão do amido com a amilase salivar."],
  clinical: ["Cárie, doença periodontal e câncer de boca."],
});

def("UBERON_0000341", "Garganta (faringe)", "throat", "digestive", "body", {
  summary: "Passagem comum para o ar e para o alimento, entre a boca e o nariz, de um lado, e a laringe e o esôfago, do outro.",
  howItWorks: ["A epiglote fecha a laringe na deglutição, desviando o alimento para o esôfago."],
  clinical: ["Faringite e amigdalite são causas frequentes de dor de garganta."],
});

def("UBERON_0001044", "Glândula salivar", "salivary gland", "digestive", "body", {
  summary: "Glândulas que produzem a saliva. As três principais são a parótida, a submandibular e a sublingual.",
  howItWorks: ["Produzem cerca de 1 litro de saliva por dia, que umedece o alimento, protege os dentes e inicia a digestão do amido."],
  clinical: ["Cálculos salivares, infecções e tumores."],
});

def("UBERON_0001831", "Glândula parótida", "parotid gland", "digestive", "body", {
  summary: "Maior glândula salivar, à frente e abaixo da orelha. Produz saliva aquosa, rica em amilase.",
  howItWorks: ["O nervo facial atravessa a glândula, o que torna sua cirurgia delicada."],
  clinical: ["A caxumba (parotidite viral) inflama a parótida e causa inchaço da face."],
});

def("UBERON_0001736", "Glândula submandibular", "submandibular gland", "digestive", "body", {
  summary: "Glândula salivar sob a mandíbula, que produz saliva mista, com muco e enzimas.",
  howItWorks: ["Responde por grande parte da saliva produzida em repouso."],
  clinical: ["É a glândula mais afetada por cálculos salivares (sialolitíase)."],
});

/* =====================================================================
   ENDOCRINE
   ===================================================================== */

def("UBERON_0002046", "Tireoide", "thyroid gland", "endocrine", "body", {
  summary:
    "Glândula em forma de borboleta, na frente do pescoço, abaixo da laringe. Regula o metabolismo do corpo.",
  howItWorks: [
    "Produz os hormônios T3 e T4, que dependem de iodo e controlam o gasto de energia, a temperatura e a frequência cardíaca.",
    "A hipófise comanda a glândula pelo TSH, em um circuito de retroalimentação negativa.",
    "As células C produzem calcitonina, que participa do controle do cálcio.",
  ],
  clinical: [
    "Hipotireoidismo (cansaço, ganho de peso, intolerância ao frio), frequentemente por tireoidite de Hashimoto.",
    "Hipertireoidismo (perda de peso, palpitações), como na doença de Graves.",
    "Nódulos são comuns, e a maioria é benigna. O exame inicial é a dosagem de TSH e T4 livre.",
  ],
  data: [
    ["Peso", "≈ 20 a 25 g"],
    ["Hormônios", "T3, T4, calcitonina"],
    ["Comando", "TSH (hipófise)"],
  ],
  terms: ["TSH", "iodo", "T3 / T4"],
});

def("UBERON_0002369", "Glândula adrenal", "adrenal gland", "endocrine", "body", {
  summary: "Par de glândulas sobre o polo superior dos rins, com duas partes: o córtex e a medula.",
  howItWorks: [
    "O córtex produz aldosterona (sódio e pressão), cortisol (estresse e glicose) e androgênios.",
    "A medula produz adrenalina e noradrenalina, os hormônios da resposta de luta ou fuga.",
  ],
  clinical: [
    "Doença de Addison (falta de cortisol), síndrome de Cushing (excesso de cortisol) e feocromocitoma (tumor da medula que causa picos de pressão).",
  ],
  data: [["Peso (cada)", "≈ 4 a 5 g"]],
});

def("UBERON_0000007", "Hipófise", "pituitary gland", "endocrine", "body", {
  summary:
    "Glândula do tamanho de uma ervilha, na sela turca, logo abaixo do hipotálamo. É chamada de glândula mestra por comandar outras glândulas.",
  howItWorks: [
    "A adeno-hipófise (anterior) produz GH, TSH, ACTH, FSH, LH e prolactina.",
    "A neuro-hipófise (posterior) libera ocitocina e ADH, produzidos no hipotálamo.",
    "Seu funcionamento é controlado pelos hormônios liberadores do hipotálamo.",
  ],
  clinical: [
    "Adenomas hipofisários são tumores geralmente benignos. Podem produzir hormônio em excesso (como a prolactina) ou comprimir o quiasma óptico, causando perda do campo visual lateral.",
  ],
  data: [["Peso", "≈ 0,5 g"]],
});

/* =====================================================================
   URINARY
   ===================================================================== */

def("UBERON_0002113", "Rim", "kidney", "urinary", "body", {
  summary:
    "Par de órgãos em forma de feijão, no retroperitônio, de cada lado da coluna. Filtram o sangue, ajustam a composição de água e sais do corpo e produzem a urina.",
  howItWorks: [
    "Cada rim tem cerca de 1 milhão de néfrons. Cada néfron filtra o plasma no glomérulo e ajusta o filtrado nos túbulos.",
    "Regulam água, sódio, potássio e o equilíbrio ácido-base.",
    "Liberam renina, participando do controle da pressão arterial.",
    "Produzem eritropoietina (que estimula a formação de hemácias) e ativam a vitamina D.",
  ],
  clinical: [
    "Doença renal crônica, cujas causas mais comuns são diabetes e hipertensão.",
    "Litíase renal (pedras), com cólica intensa. Infecção urinária pode subir e causar pielonefrite.",
    "Exames: creatinina, ureia, taxa de filtração glomerular estimada e exame de urina.",
  ],
  data: [
    ["Comprimento", "≈ 10 a 12 cm"],
    ["Peso (cada)", "120 a 170 g"],
    ["Fluxo sanguíneo", "≈ 20 a 25% do débito cardíaco"],
    ["Filtração glomerular normal", "≈ 90 a 120 mL/min/1,73 m²"],
    ["Plasma filtrado por dia", "≈ 180 L"],
    ["Urina por dia", "1 a 2 L"],
  ],
  terms: ["néfron", "glomérulo", "creatinina", "ureter"],
});

def("UBERON_0001225", "Córtex renal", "renal cortex", "urinary", "body", {
  summary: "Camada externa do rim, onde ficam os glomérulos e a maior parte dos túbulos contorcidos.",
  howItWorks: ["É onde acontece a filtração do sangue, a primeira etapa da formação da urina."],
  clinical: ["Nas glomerulonefrites, a inflamação dos glomérulos do córtex causa sangue e proteína na urina."],
});

def("UBERON_0001255", "Bexiga urinária", "urinary bladder", "urinary", "body", {
  summary: "Reservatório muscular na pelve que armazena a urina vinda dos ureteres até a micção.",
  howItWorks: [
    "O músculo detrusor relaxa para armazenar e contrai para esvaziar. A vontade de urinar surge com 150 a 300 mL.",
    "É revestida por urotélio, um epitélio que suporta o contato com a urina.",
  ],
  clinical: ["Infecção urinária (cistite), bexiga hiperativa, retenção urinária e câncer de bexiga."],
  data: [["Capacidade", "≈ 400 a 600 mL"]],
});

/* =====================================================================
   REPRODUCTIVE (male view)
   ===================================================================== */

def("UBERON_0002367", "Próstata", "prostate gland", "reproductive", "body", {
  summary: "Glândula do tamanho de uma noz, abaixo da bexiga e em volta da uretra.",
  howItWorks: ["Produz parte do líquido seminal, que nutre e protege os espermatozoides."],
  clinical: [
    "Hiperplasia prostática benigna, que causa jato fraco e levantar à noite para urinar.",
    "Câncer de próstata. A decisão sobre rastreamento com PSA deve ser conversada com o médico.",
  ],
});

def("UBERON_0000473", "Testículo", "testis", "reproductive", "body", {
  summary: "Gônada masculina, alojada no escroto, onde ficam um pouco abaixo da temperatura do corpo.",
  howItWorks: ["Produz espermatozoides nos túbulos seminíferos e testosterona nas células de Leydig."],
  clinical: ["Torção testicular (emergência cirúrgica), criptorquidia e câncer de testículo, mais comum em jovens."],
});

def("UBERON_0001301", "Epidídimo", "epididymis", "reproductive", "body", {
  summary: "Tubo muito enrolado atrás de cada testículo.",
  howItWorks: ["Os espermatozoides amadurecem e ficam armazenados ali. Esticado, o tubo teria cerca de 6 m."],
  clinical: ["Epididimite: inflamação, em geral por infecção."],
});

def("UBERON_0001000", "Ducto deferente", "vas deferens", "reproductive", "body", {
  summary: "Ducto muscular que leva os espermatozoides do epidídimo até a uretra.",
  howItWorks: ["Contrações de sua parede empurram os espermatozoides na ejaculação."],
  clinical: ["A vasectomia é o corte ou o bloqueio desse ducto como método contraceptivo."],
});

def("UBERON_0000998", "Vesícula seminal", "seminal vesicle", "reproductive", "body", {
  summary: "Par de glândulas atrás da bexiga.",
  howItWorks: ["Produzem a maior parte do líquido seminal, rico em frutose, que nutre os espermatozoides."],
  clinical: ["Podem ser afetadas por infecções e, mais raramente, por tumores."],
});

def("UBERON_0000989", "Pênis", "penis", "reproductive", "body", {
  summary: "Órgão genital externo masculino, que também conduz a urina.",
  howItWorks: ["A ereção ocorre pelo enchimento de sangue dos corpos cavernosos."],
  clinical: ["Disfunção erétil, fimose e doença de Peyronie."],
});

def("UBERON_0000310", "Mama", "breast", "reproductive", "body", {
  summary: "Glândula mamária, presente em ambos os sexos e mais desenvolvida na mulher.",
  howItWorks: ["Produz leite sob a ação da prolactina, e a ocitocina promove sua ejeção."],
  clinical: ["O câncer de mama é muito comum. Mamografia e autoexame ajudam na detecção precoce."],
});

/* =====================================================================
   LYMPHATIC AND IMMUNE
   ===================================================================== */

def("UBERON_0002106", "Baço", "spleen", "lymphatic", "body", {
  summary:
    "Maior órgão linfoide do corpo, no quadrante superior esquerdo do abdome, protegido pelas costelas 9 a 11.",
  howItWorks: [
    "A polpa branca abriga linfócitos e participa da resposta imune ao sangue.",
    "A polpa vermelha filtra o sangue e remove hemácias velhas ou danificadas.",
    "Armazena plaquetas e, na vida fetal, produz células do sangue.",
  ],
  clinical: [
    "Esplenomegalia (baço aumentado) em infecções, doenças do fígado e doenças do sangue.",
    "Ruptura por trauma abdominal pode causar hemorragia grave. Sem o baço, aumenta o risco de infecções por bactérias encapsuladas, por isso há vacinas específicas.",
  ],
  data: [
    ["Peso", "≈ 150 g"],
    ["Comprimento", "≈ 12 cm"],
  ],
});

def("UBERON_0000029", "Linfonodo", "lymph node", "lymphatic", "body", {
  summary: "Pequenos órgãos em forma de feijão, espalhados pelo corpo, que filtram a linfa e abrigam células de defesa.",
  howItWorks: ["Os linfócitos B e T encontram antígenos aqui e iniciam a resposta imune."],
  clinical: [
    "Linfonodos aumentados (linfadenopatia) são comuns em infecções. Se persistirem, endurecidos ou sem dor, precisam de investigação.",
  ],
});

def("UBERON_0002371", "Medula óssea", "bone marrow", "lymphatic", "body", {
  summary: "Tecido esponjoso dentro dos ossos, onde as células do sangue são formadas.",
  howItWorks: [
    "A medula vermelha produz hemácias, leucócitos e plaquetas (hematopoese) a partir de células-tronco.",
    "A medula amarela armazena gordura.",
  ],
  clinical: ["Leucemias, anemia aplástica e mieloma. O transplante de medula pode curar algumas dessas doenças."],
});

def("UBERON_0002372", "Tonsila", "tonsil", "lymphatic", "body", {
  summary: "Tecido linfoide na faringe que forma parte de um anel de defesa na entrada das vias aéreas e digestivas.",
  howItWorks: ["Entram em contato precoce com microrganismos inalados ou ingeridos e ajudam a treinar o sistema imune."],
  clinical: ["Amigdalite, em geral viral e às vezes bacteriana (estreptococo). A retirada é indicada em casos recorrentes ou obstrutivos."],
});

/* =====================================================================
   MUSCULOSKELETAL
   ===================================================================== */

def("UBERON_0001134", "Músculo esquelético", "skeletal muscle", "musculoskeletal", "body", {
  summary: "Músculo estriado de contração voluntária, preso aos ossos por tendões.",
  howItWorks: ["A contração resulta do deslizamento de filamentos de actina e miosina nas fibras.", "Responde por cerca de 40% do peso corporal."],
  clinical: ["Sarcopenia (perda de massa muscular com a idade), distrofias musculares e rabdomiólise."],
});

def("UBERON_00024818", "Osso", "bone", "musculoskeletal", "body", {
  summary: "Tecido mineralizado, rico em cálcio e fosfato, que forma o esqueleto.",
  howItWorks: [
    "Sustenta o corpo, protege órgãos, serve de alavanca para os músculos, armazena cálcio e abriga a medula óssea.",
    "O adulto tem 206 ossos. O osso é remodelado a vida toda.",
  ],
  clinical: ["Osteoporose (perda de massa óssea) e fraturas. Cálcio, vitamina D e exercício com carga protegem o osso."],
});

def("UBERON_0007844", "Cartilagem", "cartilage", "musculoskeletal", "body", {
  summary: "Tecido firme e flexível, sem vasos sanguíneos, que reveste as articulações e forma estruturas como o nariz e a orelha.",
  howItWorks: ["Amortece o impacto e reduz o atrito nas articulações."],
  clinical: ["Na osteoartrite, a cartilagem se desgasta. Como não tem vasos, a recuperação é lenta e limitada."],
});

/* =====================================================================
   SENSES
   ===================================================================== */

def("UBERON_0000970", "Olho", "eye", "senses", "body", {
  summary: "Órgão da visão, com cerca de 2,4 cm de diâmetro, que transforma luz em sinais nervosos.",
  howItWorks: [
    "A córnea e o cristalino focalizam a luz na retina.",
    "Na retina, os cones (cores e detalhe) e os bastonetes (pouca luz) geram sinais que seguem pelo nervo óptico.",
    "A íris regula a quantidade de luz pela pupila.",
  ],
  clinical: ["Miopia, hipermetropia e astigmatismo (erros de refração), catarata e glaucoma."],
});

/* =====================================================================
   INTEGUMENTARY
   ===================================================================== */

def("UBERON_0000014", "Pele", "zone of skin", "integumentary", "body", {
  summary:
    "Maior órgão do corpo, que o reveste por completo. Forma uma barreira entre o meio interno e o ambiente.",
  howItWorks: [
    "Três camadas: epiderme (externa, sem vasos), derme (com vasos, nervos e glândulas) e hipoderme (gordura, em profundidade).",
    "Protege contra microrganismos, perda de água, atrito e radiação ultravioleta.",
    "Regula a temperatura do corpo por meio do suor e da dilatação ou contração dos vasos.",
    "Contém receptores de tato, pressão, dor e temperatura.",
    "Sintetiza vitamina D quando exposta à luz solar.",
  ],
  clinical: [
    "Câncer de pele: o carcinoma basocelular é o mais comum e o melanoma é o mais grave. Protetor solar e a avaliação de pintas que mudam de forma ou cor ajudam na prevenção e no diagnóstico precoce.",
    "Dermatite atópica, psoríase, acne e infecções cutâneas.",
    "Queimaduras são classificadas conforme a profundidade e a área atingida.",
  ],
  data: [
    ["Área (adulto)", "≈ 1,5 a 2 m²"],
    ["Peso", "≈ 15% do peso corporal"],
    ["Espessura", "≈ 1 a 4 mm"],
    ["Renovação da epiderme", "≈ 4 semanas"],
  ],
  terms: ["epiderme", "derme", "melanina", "queratina"],
});

/* =====================================================================
   GENERAL TISSUES
   ===================================================================== */

def("UBERON_0001013", "Tecido adiposo", "adipose tissue", "tissues", "body", {
  summary: "Tecido que armazena energia na forma de gordura.",
  howItWorks: ["Reserva energética, isolante térmico e amortecedor. Também produz hormônios, como a leptina.", "O tecido marrom produz calor (termogênese)."],
  clinical: ["O excesso de gordura visceral aumenta o risco de diabetes tipo 2 e doenças do coração."],
});

def("UBERON_0001135", "Músculo liso", "smooth muscle", "tissues", "body", {
  summary: "Músculo de contração involuntária, sem estrias, nas paredes de vasos e órgãos ocos.",
  howItWorks: ["Controlado pelo sistema nervoso autônomo, regula o calibre dos vasos, o peristaltismo e o esvaziamento da bexiga."],
  clinical: ["Seu relaxamento ou contração inadequados participam da hipertensão e da asma."],
});

def("UBERON_0001021", "Nervo", "nerve", "tissues", "body", {
  summary: "Feixe de axônios do sistema nervoso periférico que liga o sistema nervoso central ao resto do corpo.",
  howItWorks: ["Leva informação sensitiva ao encéfalo e comandos motores aos músculos."],
  clinical: ["Neuropatia periférica (como no diabetes) e compressões, como a síndrome do túnel do carpo."],
});

/* =====================================================================
   NERVOUS: body and spinal cord
   ===================================================================== */

def("UBERON_0000955", "Encéfalo", "brain", "nervous", "body", {
  summary:
    "Centro de controle do sistema nervoso, protegido pelo crânio e pelas meninges e banhado por líquido cerebrospinal. Integra sensações, comanda movimentos e sustenta pensamento, memória e emoção.",
  howItWorks: [
    "Cérebro (hemisférios): cognição, linguagem e movimento voluntário.",
    "Diencéfalo (tálamo e hipotálamo): relé sensorial e controle da homeostase.",
    "Tronco encefálico (mesencéfalo, ponte e bulbo): funções vitais, como respiração e ritmo cardíaco.",
    "Cerebelo: coordenação e equilíbrio.",
    "Consome cerca de 20% da energia do corpo em repouso.",
  ],
  clinical: [
    "AVC isquêmico (obstrução) e hemorrágico (ruptura de vaso).",
    "Epilepsia, demências (como a doença de Alzheimer) e traumatismo cranioencefálico.",
    "Exames: tomografia, ressonância magnética e eletroencefalograma.",
  ],
  data: [
    ["Peso", "≈ 1,3 a 1,4 kg"],
    ["Neurônios", "≈ 86 bilhões"],
    ["Consumo de energia", "≈ 20% (com ≈ 2% da massa)"],
    ["Fluxo sanguíneo", "≈ 15% do débito cardíaco"],
    ["Camadas das meninges", "3"],
  ],
  terms: ["neurônio", "sinapse", "substância cinzenta", "líquor"],
  openView: "brain",
});

def("UBERON_0002240", "Medula espinhal", "spinal cord", "nervous", "body", {
  summary: "Cordão de tecido nervoso dentro do canal vertebral, que liga o encéfalo ao corpo.",
  howItWorks: [
    "Vias ascendentes levam sensações ao encéfalo e vias descendentes levam comandos aos músculos.",
    "Dela saem 31 pares de nervos espinais. Também coordena reflexos, como o patelar.",
  ],
  clinical: ["Lesões da medula causam perda de movimento (paralisia) e de sensibilidade abaixo do nível atingido."],
  data: [
    ["Comprimento", "≈ 45 cm"],
    ["Termina em", "L1 a L2 (cone medular)"],
    ["Nervos espinais", "31 pares"],
  ],
});

def("UBERON_0002245", "Hemisfério cerebelar", "cerebellar hemisphere", "nervous", "body", {
  summary: "Porções laterais do cerebelo, de cada lado do verme.",
  howItWorks: ["Coordenam movimentos finos dos membros do mesmo lado do corpo."],
  clinical: ["Lesões causam ataxia: movimentos descoordenados, tremor ao alcançar objetos e marcha instável."],
});

/* =====================================================================
   NERVOUS: brain in detail
   ===================================================================== */

def("UBERON_0000956", "Córtex cerebral", "cerebral cortex", "nervous", "brain", {
  summary:
    "Camada externa de substância cinzenta dos hemisférios, com 2 a 4 mm de espessura. É dobrada em giros e sulcos, o que aumenta a área sem aumentar o volume do crânio.",
  howItWorks: [
    "O neocórtex tem seis camadas de neurônios, com áreas sensoriais, motoras e de associação.",
    "Divide-se em quatro lobos: frontal, parietal, temporal e occipital.",
    "É a sede da consciência, da linguagem, do planejamento e da percepção.",
  ],
  clinical: [
    "Um AVC no córtex causa déficits específicos, como afasia, fraqueza de um lado do corpo ou negligência.",
    "Epilepsias focais e atrofia cortical nas demências.",
  ],
  data: [
    ["Espessura", "≈ 2 a 4 mm"],
    ["Área desdobrada", "≈ 2.000 a 2.500 cm²"],
    ["Neurônios corticais", "≈ 16 bilhões"],
    ["Camadas (neocórtex)", "6"],
  ],
  terms: ["giro", "sulco", "neocórtex", "lobo"],
});

def("UBERON_0001870", "Córtex frontal", "frontal cortex", "nervous", "brain", {
  summary: "Região anterior do cérebro, a maior em tamanho, responsável por movimento voluntário, fala e planejamento.",
  howItWorks: [
    "O córtex motor primário, no giro pré-central, comanda os músculos voluntários.",
    "A área de Broca, no hemisfério dominante, organiza a produção da fala.",
    "A porção anterior (pré-frontal) trata de planejamento e decisões.",
  ],
  clinical: [
    "Afasia de Broca: compreende, mas fala com dificuldade.",
    "O caso de Phineas Gage (1848), que mudou de personalidade após lesão frontal, é um clássico da neurologia.",
    "Lesões podem causar apatia ou perda de inibição.",
  ],
});

def("UBERON_0000451", "Córtex pré-frontal", "prefrontal cortex", "nervous", "brain", {
  summary: "Parte anterior do lobo frontal, ligada às funções executivas: o que permite planejar, decidir e controlar impulsos.",
  howItWorks: [
    "Memória de trabalho: manter e manipular informação por alguns segundos.",
    "Tomada de decisão, atenção sustentada e regulação das emoções.",
    "Continua amadurecendo até o início da vida adulta, em torno dos 25 anos.",
  ],
  clinical: ["Está implicado no TDAH, na demência frontotemporal e na esquizofrenia."],
});

def("UBERON_0002702", "Giro frontal médio", "middle frontal gyrus", "nervous", "brain", {
  summary: "Faixa de córtex no lobo frontal, entre os giros frontais superior e inferior. Inclui parte do córtex pré-frontal dorsolateral.",
  howItWorks: ["Participa da atenção, da memória de trabalho e do redirecionamento do foco."],
  clinical: ["Alterações de sua atividade são estudadas em depressão e TDAH."],
});

def("UBERON_0001872", "Lobo parietal", "parietal lobe", "nervous", "brain", {
  summary: "Lobo no topo e atrás do cérebro, que integra sensações do corpo com a noção de espaço.",
  howItWorks: [
    "O giro pós-central é o córtex somatossensorial primário: tato, dor, temperatura e posição do corpo.",
    "Integra informação visual e do corpo para guiar o movimento e a atenção ao espaço.",
  ],
  clinical: [
    "Negligência espacial: lesão do parietal direito faz a pessoa ignorar o lado esquerdo do espaço.",
    "Síndrome de Gerstmann (lesão parietal esquerda): dificuldade para calcular, escrever, distinguir direita e esquerda e reconhecer os dedos.",
  ],
});

def("UBERON_0001871", "Lobo temporal", "temporal lobe", "nervous", "brain", {
  summary: "Lobo na lateral do cérebro, abaixo da fissura lateral. Processa som, linguagem e memória.",
  howItWorks: [
    "O córtex auditivo primário recebe os sinais do som, no giro temporal superior.",
    "A área de Wernicke, no hemisfério dominante, é central para a compreensão da linguagem.",
    "A região medial, com hipocampo e amígdala, forma memórias e emoções.",
    "O giro fusiforme participa do reconhecimento de rostos.",
  ],
  clinical: [
    "Afasia de Wernicke: fala fluente, mas sem sentido, e dificuldade de compreender.",
    "Epilepsia do lobo temporal é a forma focal mais comum em adultos.",
  ],
});

def("UBERON_0002771", "Giro temporal médio", "middle temporal gyrus", "nervous", "brain", {
  summary: "Giro na parte lateral do lobo temporal, entre os giros temporais superior e inferior.",
  howItWorks: ["Envolvido no significado das palavras e na percepção de movimento visual."],
  clinical: ["A atrofia da região temporal anterior ocorre em doenças como a demência semântica."],
});

def("UBERON_0002021", "Lobo occipital", "occipital lobe", "nervous", "brain", {
  summary: "Lobo na parte posterior do cérebro, dedicado quase por completo à visão.",
  howItWorks: [
    "O córtex visual primário (V1) fica ao longo do sulco calcarino e recebe a informação vinda da retina pelo tálamo.",
    "Áreas vizinhas processam forma, cor e movimento.",
  ],
  clinical: [
    "Lesão de um lado causa hemianopsia homônima: perda do mesmo lado do campo visual nos dois olhos.",
    "A aura visual da enxaqueca tem origem nessa região.",
  ],
});

def("UBERON_0003027", "Córtex cingulado", "cingulate cortex", "nervous", "brain", {
  summary: "Faixa de córtex acima do corpo caloso, que liga o sistema límbico ao córtex.",
  howItWorks: ["Participa da emoção, da dor, da atenção e do monitoramento de erros."],
  clinical: ["É alvo de estudo em depressão, TOC e dor crônica."],
});

def("UBERON_0002421", "Hipocampo", "hippocampus", "nervous", "brain", {
  summary:
    "Estrutura em forma de cavalo-marinho no lobo temporal medial. É essencial para formar novas memórias e para a navegação no espaço.",
  howItWorks: [
    "Consolida memórias declarativas, tanto episódicas (o que vivi) quanto semânticas (o que sei).",
    "Contém células de lugar, que representam a posição do animal no ambiente.",
    "Recebe informação do córtex entorrinal e a devolve ao córtex, onde as memórias de longo prazo são armazenadas.",
    "A neurogênese no giro denteado persiste em adultos, embora a extensão em humanos seja debatida.",
  ],
  clinical: [
    "A doença de Alzheimer costuma afetar o hipocampo cedo, e por isso as primeiras queixas são de memória recente.",
    "O caso do paciente H.M., que perdeu a capacidade de formar novas memórias após a remoção bilateral do hipocampo, moldou a neurociência da memória.",
    "A esclerose hipocampal é causa frequente de epilepsia do lobo temporal.",
  ],
  data: [
    ["Comprimento", "≈ 4 a 5 cm"],
    ["Subdivisões", "CA1 a CA4, giro denteado, subículo"],
    ["Localização", "Lobo temporal medial"],
  ],
  terms: ["memória declarativa", "células de lugar", "giro denteado"],
});

def("UBERON_0001876", "Amígdala", "amygdala", "nervous", "brain", {
  summary: "Conjunto de núcleos em forma de amêndoa no lobo temporal medial, junto ao hipocampo.",
  howItWorks: [
    "Detecta ameaças e participa do condicionamento do medo.",
    "Atribui valor emocional aos estímulos e reforça a memória de eventos emocionais, em conjunto com o hipocampo.",
    "Aciona respostas do corpo ao medo por meio do hipotálamo e do tronco encefálico.",
  ],
  clinical: [
    "Hiperreatividade da amígdala é associada a transtornos de ansiedade e ao estresse pós-traumático.",
    "Na rara doença de Urbach-Wiethe, a calcificação das amígdalas reduz a percepção do medo.",
  ],
  data: [
    ["Tamanho", "≈ 1 a 2 cm"],
    ["Núcleos principais", "basolateral, central, corticomedial"],
  ],
});

def("UBERON_0001897", "Tálamo", "thalamus", "nervous", "brain", {
  summary: "Massa de substância cinzenta no centro do cérebro, acima do hipotálamo. Funciona como uma estação de retransmissão.",
  howItWorks: [
    "Quase toda informação sensorial passa pelo tálamo antes de chegar ao córtex. O olfato é a exceção.",
    "O corpo geniculado lateral retransmite a visão e o medial retransmite a audição.",
    "Participa da regulação do sono, da vigília e da atenção.",
  ],
  clinical: ["AVC talâmico pode causar perda de sensibilidade do lado oposto do corpo e dor central."],
});

def("UBERON_0001898", "Hipotálamo", "hypothalamus", "nervous", "brain", {
  summary: "Pequena região abaixo do tálamo, com cerca de 4 g, que mantém o equilíbrio interno do corpo (homeostase).",
  howItWorks: [
    "Regula a temperatura, a fome, a sede e o ciclo sono-vigília (núcleo supraquiasmático).",
    "Comanda a hipófise por hormônios liberadores (CRH, TRH, GnRH e GHRH).",
    "Produz ocitocina e ADH, liberados pela neuro-hipófise.",
    "Coordena a resposta ao estresse pelo eixo hipotálamo-hipófise-adrenal.",
  ],
  clinical: ["Diabetes insípido central (falta de ADH), distúrbios endócrinos e obesidade de origem hipotalâmica."],
  data: [["Massa", "≈ 4 g"]],
});

def("UBERON_0001894", "Diencéfalo", "diencephalon", "nervous", "brain", {
  summary: "Região central do encéfalo entre os hemisférios e o tronco encefálico.",
  howItWorks: ["Reúne o tálamo, o hipotálamo, o epitálamo (com a glândula pineal) e o subtálamo."],
  clinical: ["Lesões podem afetar sono, temperatura, hormônios e a transmissão sensorial."],
});

def("UBERON_0001905", "Glândula pineal", "pineal gland", "endocrine", "brain", {
  summary: "Pequena glândula em forma de pinha no centro do encéfalo.",
  howItWorks: [
    "Produz melatonina ao escurecer, o que sinaliza ao corpo que é noite.",
    "Está ligada ao relógio biológico, com informação da luz que vem da retina via núcleo supraquiasmático.",
  ],
  clinical: ["Calcifica com a idade e aparece nas tomografias. Tumores pineais são raros e podem causar hidrocefalia."],
  data: [["Tamanho", "≈ 5 a 8 mm"]],
});

def("UBERON_0001896", "Bulbo (medula oblonga)", "medulla oblongata", "nervous", "brain", {
  summary: "Parte inferior do tronco encefálico, que continua com a medula espinhal ao nível do forame magno.",
  howItWorks: [
    "Abriga centros que controlam a respiração, a frequência cardíaca e a pressão arterial.",
    "Coordena reflexos como tosse, espirro, vômito e deglutição.",
    "Nas pirâmides, a maioria das fibras motoras cruza para o lado oposto, por isso cada hemisfério comanda o lado contrário do corpo.",
  ],
  clinical: [
    "AVC bulbar lateral (síndrome de Wallenberg): tontura, dificuldade para engolir e alteração da sensibilidade.",
    "Lesões extensas costumam ser fatais, e a herniação do cerebelo pode comprimir o bulbo.",
  ],
  data: [["Comprimento", "≈ 3 cm"]],
});

def("UBERON_0002037", "Cerebelo", "cerebellum", "nervous", "brain", {
  summary:
    "Estrutura posterior e inferior, que ocupa cerca de 10% do volume do encéfalo, mas reúne a maior parte dos seus neurônios.",
  howItWorks: [
    "Coordena movimentos, ajustando força, direção e tempo.",
    "Mantém o equilíbrio e a postura.",
    "Participa do aprendizado motor, como andar de bicicleta.",
    "Também contribui para funções cognitivas e para o ajuste fino da atenção.",
  ],
  clinical: [
    "Ataxia cerebelar: marcha instável, tremor ao alcançar objetos e fala arrastada.",
    "O álcool em excesso afeta o cerebelo de forma aguda.",
  ],
  data: [
    ["Volume", "≈ 10% do encéfalo"],
    ["Neurônios", "≈ 69 bilhões (cerca de 80% do total)"],
    ["Significado do nome", "pequeno cérebro"],
  ],
});

def("UBERON_0001873", "Núcleo caudado", "caudate nucleus", "nervous", "brain", {
  summary: "Núcleo em forma de C que acompanha o ventrículo lateral. Faz parte dos núcleos da base.",
  howItWorks: ["Participa do controle motor, do aprendizado e de comportamentos dirigidos a metas."],
  clinical: ["A degeneração do caudado e do putâmen é o marco da doença de Huntington."],
});

def("UBERON_0001874", "Putâmen", "putamen", "nervous", "brain", {
  summary: "Núcleo lateral dos núcleos da base. Junto com o caudado forma o estriado.",
  howItWorks: ["Atua na execução de movimentos e no aprendizado de hábitos."],
  clinical: ["Na doença de Parkinson, a falta de dopamina no putâmen está por trás da lentidão e da rigidez."],
});

def("UBERON_0001875", "Globo pálido", "globus pallidus", "nervous", "brain", {
  summary: "Núcleo medial ao putâmen. É a principal via de saída dos núcleos da base.",
  howItWorks: ["Inibe o tálamo e assim ajuda a selecionar quais movimentos serão liberados."],
  clinical: ["A estimulação cerebral profunda no globo pálido é usada em Parkinson avançado e distonias."],
});

def("UBERON_0002038", "Substância negra", "substantia nigra", "nervous", "brain", {
  summary: "Núcleo do mesencéfalo, escuro pela melanina de seus neurônios.",
  howItWorks: ["Neurônios dopaminérgicos da parte compacta enviam dopamina ao estriado e modulam o movimento."],
  clinical: ["Na doença de Parkinson, esses neurônios degeneram. A levodopa repõe o precursor da dopamina."],
});

def("UBERON_0001882", "Núcleo accumbens", "nucleus accumbens", "nervous", "brain", {
  summary: "Núcleo na base do estriado, central no circuito da recompensa.",
  howItWorks: ["Recebe dopamina da via mesolímbica e participa da motivação, do prazer e do reforço de comportamentos."],
  clinical: ["Está envolvido na dependência de substâncias e na anedonia (perda de prazer) da depressão."],
});

def("UBERON_0002148", "Lócus cerúleo", "locus ceruleus", "nervous", "brain", {
  summary: "Pequeno núcleo na ponte do tronco encefálico, a principal fonte de noradrenalina do encéfalo. O nome significa mancha azul.",
  howItWorks: ["Regula o estado de alerta, a atenção e a resposta ao estresse."],
  clinical: ["Sua degeneração começa cedo nas doenças de Alzheimer e de Parkinson."],
  data: [["Neurônios", "≈ 15 a 20 mil de cada lado"]],
});

def("UBERON_0002360", "Meninges", "meninx", "nervous", "brain", {
  summary: "Três membranas que envolvem e protegem o encéfalo e a medula espinhal.",
  howItWorks: [
    "Dura-máter: a camada externa, espessa e resistente.",
    "Aracnoide: a camada média. O espaço subaracnóideo abaixo dela contém o líquido cerebrospinal.",
    "Pia-máter: a camada interna, aderida à superfície do cérebro.",
  ],
  clinical: [
    "Meningite: inflamação das meninges. A forma bacteriana é emergência médica.",
    "Hematoma epidural: sangue acima da dura, após trauma na têmpora. Hematoma subdural: abaixo da dura, mais comum em idosos.",
    "Hemorragia subaracnóidea, por ruptura de aneurisma, causa uma dor de cabeça súbita e intensa.",
  ],
  data: [["Camadas", "3"]],
});

def("UBERON_0002285", "Ventrículo lateral", "telencephalic ventricle", "nervous", "brain", {
  summary: "Cavidades dentro dos hemisférios cerebrais, preenchidas por líquido cerebrospinal (líquor).",
  howItWorks: [
    "O plexo corioide produz o líquor, que amortece o encéfalo e leva nutrientes e resíduos.",
    "Os ventrículos laterais ligam-se ao terceiro e ao quarto ventrículo, formando um sistema de quatro cavidades.",
  ],
  clinical: ["Hidrocefalia: acúmulo de líquor com dilatação dos ventrículos. Pode ser tratada com uma derivação."],
  data: [
    ["Líquor produzido", "≈ 500 mL/dia"],
    ["Volume total de líquor", "≈ 150 mL"],
    ["Ventrículos", "4"],
  ],
});
