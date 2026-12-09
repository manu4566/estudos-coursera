// Conteúdo do atlas. A chave de cada estrutura é o ID UBERON que já vem
// embutido nos SVGs (ex.: UBERON_0000948 = coração).
//
// Campos de cada estrutura:
//   pt, en     nome em português e em inglês
//   sis        sistema (chave de SISTEMAS)
//   vista      vista preferida: "corpo" ou "encefalo"
//   resumo     parágrafo de abertura
//   funcao     lista de pontos sobre como funciona
//   clinica    lista de pontos sobre doenças e exames
//   dados      pares [rótulo, valor] de referência (adulto, valores aproximados)
//   termos     vocabulário-chave (opcional)

const SISTEMAS = {
  nervoso: { nome: "Sistema nervoso", cor: "#7b5a46" },
  cardiovascular: { nome: "Sistema cardiovascular", cor: "#9a3a2e" },
  respiratorio: { nome: "Sistema respiratório", cor: "#c27c63" },
  digestorio: { nome: "Sistema digestório", cor: "#b98a3e" },
  endocrino: { nome: "Sistema endócrino", cor: "#c0642f" },
  urinario: { nome: "Sistema urinário", cor: "#a1565a" },
  reprodutor: { nome: "Sistema reprodutor", cor: "#b88b7a" },
  linfatico: { nome: "Linfático e imune", cor: "#8a8a4c" },
  musculoesqueletico: { nome: "Musculoesquelético", cor: "#bfa987" },
  sentidos: { nome: "Órgãos dos sentidos", cor: "#b07f4f" },
  tegumentar: { nome: "Sistema tegumentar", cor: "#d1ad8c" },
  tecidos: { nome: "Tecidos gerais", cor: "#a89580" },
};

const ESTRUTURAS = {};

function def(id, pt, en, sis, vista, conteudo) {
  ESTRUTURAS[id] = { id, pt, en, sis, vista, ...conteudo };
}

/* =====================================================================
   CARDIOVASCULAR
   ===================================================================== */

def("UBERON_0000948", "Coração", "heart", "cardiovascular", "corpo", {
  resumo:
    "Órgão muscular oco, do tamanho aproximado de um punho fechado, situado no mediastino médio, levemente à esquerda da linha média. Funciona como uma bomba dupla: o lado direito envia sangue aos pulmões e o lado esquerdo o distribui para o resto do corpo.",
  funcao: [
    "Quatro câmaras: os átrios direito e esquerdo recebem o sangue; os ventrículos direito e esquerdo o ejetam.",
    "Quatro valvas (tricúspide, pulmonar, mitral e aórtica) garantem que o sangue flua em um único sentido.",
    "O nó sinoatrial, no átrio direito, gera o impulso elétrico que dita o ritmo. O sinal passa pelo nó atrioventricular e pelo feixe de His até os ventrículos.",
    "Em repouso, bombeia cerca de 5 litros de sangue por minuto (débito cardíaco).",
    "O próprio músculo cardíaco (miocárdio) é nutrido pelas artérias coronárias, que saem da base da aorta.",
  ],
  clinica: [
    "Infarto agudo do miocárdio: obstrução de uma artéria coronária, em geral por placa de aterosclerose com trombo, que leva à morte de parte do músculo.",
    "Insuficiência cardíaca: o coração não bombeia o suficiente para as necessidades do corpo.",
    "Arritmias, como a fibrilação atrial, e doenças valvares (estenose e regurgitação).",
    "Exames comuns: eletrocardiograma (ECG), ecocardiograma e cateterismo cardíaco.",
  ],
  dados: [
    ["Peso (adulto)", "250 a 350 g"],
    ["Frequência em repouso", "60 a 100 bpm"],
    ["Batimentos por dia", "cerca de 100 mil"],
    ["Débito cardíaco em repouso", "≈ 5 L/min"],
    ["Câmaras / valvas", "4 / 4"],
    ["Localização", "Mediastino médio"],
  ],
  termos: ["miocárdio", "pericárdio", "sístole", "diástole"],
});

def("UBERON_0002084", "Ventrículo esquerdo", "left ventricle", "cardiovascular", "corpo", {
  resumo:
    "Câmara de parede mais espessa do coração. Ejeta o sangue oxigenado pela valva aórtica para a aorta e daí para todo o corpo.",
  funcao: [
    "Gera a pressão que mantém a circulação sistêmica, por isso sua parede é cerca de três vezes mais espessa que a do ventrículo direito.",
    "Enche-se durante a diástole, vindo do átrio esquerdo pela valva mitral.",
  ],
  clinica: [
    "A fração de ejeção (percentual de sangue ejetado a cada batimento) normal fica em torno de 55 a 70%. Valores baixos indicam insuficiência cardíaca.",
    "A hipertensão de longa data pode causar hipertrofia do ventrículo esquerdo.",
  ],
  dados: [["Fração de ejeção normal", "≈ 55 a 70%"]],
});

def("UBERON_0002079", "Átrio esquerdo", "left atrium", "cardiovascular", "corpo", {
  resumo:
    "Câmara que recebe o sangue oxigenado vindo dos pulmões pelas quatro veias pulmonares e o envia ao ventrículo esquerdo.",
  funcao: ["Atua como reservatório e como bomba auxiliar, contribuindo com parte do enchimento final do ventrículo."],
  clinica: [
    "Fibrilação atrial: o átrio perde a contração organizada, o que favorece a formação de coágulos e aumenta o risco de AVC.",
  ],
});

def("UBERON_0006618", "Apêndice atrial", "atrial appendage", "cardiovascular", "corpo", {
  resumo:
    "Pequena bolsa em forma de orelha que se projeta do átrio. O apêndice atrial esquerdo é o mais estudado.",
  funcao: ["Aumenta a capacidade do átrio e participa da regulação do volume de sangue."],
  clinica: [
    "Na fibrilação atrial, a maioria dos coágulos se forma no apêndice atrial esquerdo. Por isso ele pode ser fechado por dispositivo ou cirurgia em casos selecionados.",
  ],
});

def("UBERON_0002135", "Valva mitral", "mitral valve", "cardiovascular", "corpo", {
  resumo:
    "Valva de duas cúspides entre o átrio esquerdo e o ventrículo esquerdo. Abre na diástole e fecha na sístole.",
  funcao: ["Impede que o sangue volte ao átrio quando o ventrículo se contrai."],
  clinica: [
    "Estenose mitral (valva estreitada, historicamente ligada à febre reumática), prolapso e regurgitação mitral. O sopro cardíaco é um sinal comum.",
  ],
});

def("UBERON_0002134", "Valva tricúspide", "tricuspid valve", "cardiovascular", "corpo", {
  resumo: "Valva de três cúspides entre o átrio direito e o ventrículo direito.",
  funcao: ["Evita o refluxo do sangue para o átrio direito durante a contração do ventrículo."],
  clinica: ["A regurgitação tricúspide é comum em doenças que dilatam o ventrículo direito."],
});

def("UBERON_0002146", "Valva pulmonar", "pulmonary valve", "cardiovascular", "corpo", {
  resumo:
    "Valva semilunar entre o ventrículo direito e o tronco da artéria pulmonar, que leva o sangue aos pulmões.",
  funcao: ["Abre na sístole do ventrículo direito e fecha em seguida, evitando que o sangue retorne."],
  clinica: ["A estenose pulmonar é uma das cardiopatias congênitas mais frequentes."],
});

def("UBERON_0000947", "Aorta", "aorta", "cardiovascular", "corpo", {
  resumo:
    "Maior artéria do corpo. Sai do ventrículo esquerdo, forma um arco e desce pelo tórax e abdome, distribuindo sangue oxigenado por seus ramos.",
  funcao: [
    "Suas paredes elásticas se distendem na sístole e retraem na diástole, mantendo o fluxo contínuo.",
    "Do arco saem o tronco braquiocefálico, a carótida comum esquerda e a subclávia esquerda.",
  ],
  clinica: [
    "Aneurisma de aorta: dilatação da parede que pode se romper.",
    "Dissecção aórtica: ruptura da camada interna, uma emergência com dor intensa e súbita.",
  ],
  dados: [["Diâmetro (adulto)", "≈ 2,5 a 3,5 cm"]],
});

def("UBERON_0001621", "Artéria coronária", "coronary artery", "cardiovascular", "corpo", {
  resumo:
    "Artérias que nascem na base da aorta e irrigam o músculo cardíaco. As principais são a coronária direita e a esquerda, que se divide em descendente anterior e circunflexa.",
  funcao: ["O fluxo da coronária esquerda ocorre sobretudo na diástole, quando o músculo está relaxado e não comprime os vasos."],
  clinica: [
    "Doença arterial coronariana: placas de gordura estreitam o vaso e causam angina ou infarto.",
    "Tratamentos incluem medicamentos, angioplastia com stent e cirurgia de revascularização.",
  ],
});

/* =====================================================================
   RESPIRATÓRIO
   ===================================================================== */

def("UBERON_0002048", "Pulmão", "lung", "respiratorio", "corpo", {
  resumo:
    "Par de órgãos esponjosos no tórax onde o ar atmosférico troca gases com o sangue. O pulmão direito tem três lobos e o esquerdo dois, porque divide espaço com o coração.",
  funcao: [
    "O ar desce pela traqueia, brônquios e bronquíolos até os alvéolos.",
    "Nos alvéolos, o oxigênio passa para o sangue e o gás carbônico faz o caminho inverso, por difusão.",
    "A inspiração depende sobretudo da contração do diafragma, que aumenta o volume do tórax.",
    "Também ajuda a regular o pH do sangue ao eliminar CO₂ e filtra pequenos coágulos da circulação.",
  ],
  clinica: [
    "Asma e DPOC: doenças obstrutivas que dificultam a saída do ar. O tabagismo é a principal causa da DPOC.",
    "Pneumonia: infecção dos alvéolos. Embolia pulmonar: coágulo que obstrui um ramo da artéria pulmonar.",
    "O câncer de pulmão é uma das principais causas de morte por câncer no mundo.",
    "Exames: radiografia de tórax, tomografia e espirometria.",
  ],
  dados: [
    ["Capacidade pulmonar total", "≈ 6 L"],
    ["Alvéolos", "300 a 500 milhões"],
    ["Frequência em repouso", "12 a 20 /min"],
    ["Lobos", "3 (direito) e 2 (esquerdo)"],
    ["Peso do par", "≈ 1 kg"],
  ],
  termos: ["alvéolo", "pleura", "hematose", "surfactante"],
});

def("UBERON_0003126", "Traqueia", "trachea", "respiratorio", "corpo", {
  resumo:
    "Tubo flexível que leva o ar da laringe até os brônquios. Sua parede tem anéis de cartilagem em forma de C, que a mantêm aberta.",
  funcao: [
    "O epitélio ciliado e as células produtoras de muco formam a escada mucociliar, que leva partículas e microrganismos de volta para a garganta.",
    "A parte posterior, sem cartilagem, é feita de músculo liso e encosta no esôfago, permitindo a passagem do alimento.",
    "Divide-se em brônquios principais na carina.",
  ],
  clinica: [
    "Obstrução por corpo estranho é uma emergência (manobra de Heimlich).",
    "Intubação e traqueostomia dão acesso direto à via aérea quando necessário.",
  ],
  dados: [
    ["Comprimento", "≈ 10 a 12 cm"],
    ["Diâmetro", "≈ 2 cm"],
    ["Anéis de cartilagem", "16 a 20"],
  ],
});

def("UBERON_0002185", "Brônquio", "bronchus", "respiratorio", "corpo", {
  resumo: "Ramos da traqueia que levam o ar a cada pulmão e se subdividem em brônquios menores e bronquíolos.",
  funcao: ["Conduzem, aquecem e umidificam o ar. A musculatura lisa de sua parede controla o calibre."],
  clinica: [
    "O brônquio principal direito é mais curto, largo e vertical, por isso corpos estranhos aspirados vão mais para o lado direito.",
    "Asma e bronquite envolvem inflamação e estreitamento dos brônquios.",
  ],
});

def("UBERON_0001103", "Diafragma", "diaphragm", "respiratorio", "corpo", {
  resumo:
    "Músculo em forma de cúpula que separa o tórax do abdome. É o principal músculo da inspiração.",
  funcao: [
    "Ao contrair, o diafragma desce e aumenta o volume do tórax, puxando o ar para dentro.",
    "É inervado pelo nervo frênico, que nasce nas raízes C3, C4 e C5 da medula cervical.",
    "Também ajuda a aumentar a pressão abdominal na tosse, na defecação e no parto.",
  ],
  clinica: [
    "Soluço: contração involuntária e repetida do diafragma.",
    "Hérnia de hiato: parte do estômago sobe para o tórax por uma abertura do diafragma.",
    "Lesões da medula cervical alta podem exigir ventilação mecânica.",
  ],
});

def("UBERON_0000977", "Pleura", "pleura", "respiratorio", "corpo", {
  resumo:
    "Membrana dupla que reveste os pulmões (pleura visceral) e a parede interna do tórax (pleura parietal), com uma fina camada de líquido entre elas.",
  funcao: ["O líquido pleural lubrifica o deslizamento dos pulmões durante a respiração e mantém os folhetos unidos."],
  clinica: [
    "Pleurite (inflamação), derrame pleural (excesso de líquido) e pneumotórax (ar no espaço pleural, que pode colapsar o pulmão).",
  ],
});

def("UBERON_0000004", "Nariz", "nose", "respiratorio", "corpo", {
  resumo: "Entrada das vias aéreas e sede do olfato.",
  funcao: [
    "Aquece, umidifica e filtra o ar que entra.",
    "O epitélio olfatório, no teto da cavidade nasal, detecta odores e os envia ao nervo olfatório (I par craniano).",
  ],
  clinica: ["Rinite, sinusite, epistaxe (sangramento nasal) e perda do olfato (anosmia)."],
});

def("UBERON_0001706", "Septo nasal", "nasal septum", "respiratorio", "corpo", {
  resumo: "Parede de cartilagem e osso que divide a cavidade nasal em duas narinas.",
  funcao: ["Direciona o fluxo de ar e dá sustentação ao nariz."],
  clinica: ["O desvio de septo é comum e pode causar obstrução nasal e ronco."],
});

def("UBERON_0001728", "Nasofaringe", "nasopharynx", "respiratorio", "corpo", {
  resumo: "Parte superior da faringe, atrás da cavidade nasal. Liga o nariz à orofaringe.",
  funcao: ["Recebe a abertura da tuba auditiva, que equaliza a pressão do ouvido médio.", "Abriga as adenoides."],
  clinica: ["Adenoides aumentadas em crianças podem obstruir a passagem do ar e favorecer otites."],
});

/* =====================================================================
   DIGESTÓRIO
   ===================================================================== */

def("UBERON_0002107", "Fígado", "liver", "digestorio", "corpo", {
  resumo:
    "Maior glândula e maior órgão interno do corpo, no quadrante superior direito do abdome, protegido pelas costelas. Recebe sangue de duas fontes e funciona como uma central metabólica.",
  funcao: [
    "Metaboliza carboidratos, lipídios e proteínas e armazena glicogênio, mantendo a glicemia estável entre as refeições.",
    "Produz a bile, que emulsifica as gorduras no intestino.",
    "Sintetiza albumina e a maior parte dos fatores de coagulação.",
    "Neutraliza e elimina substâncias tóxicas e medicamentos (biotransformação).",
    "Tem grande capacidade de regeneração: pode recuperar massa após uma ressecção parcial.",
  ],
  clinica: [
    "Hepatites virais (A, B e C), esteatose hepática (gordura no fígado) e doença hepática alcoólica.",
    "Cirrose: substituição do tecido por fibrose, com hipertensão portal e risco de insuficiência hepática.",
    "Icterícia (pele e olhos amarelados) por excesso de bilirrubina.",
    "Exames: transaminases (TGO/TGP), bilirrubinas e ultrassonografia.",
  ],
  dados: [
    ["Peso", "1,4 a 1,6 kg"],
    ["Irrigação", "veia porta (≈ 75%) e artéria hepática (≈ 25%)"],
    ["Fluxo sanguíneo", "≈ 25% do débito cardíaco"],
    ["Unidade funcional", "lóbulo hepático"],
    ["Localização", "Hipocôndrio direito"],
  ],
  termos: ["hepatócito", "bile", "veia porta", "glicogênio"],
});

def("UBERON_0000945", "Estômago", "stomach", "digestorio", "corpo", {
  resumo:
    "Bolsa muscular em forma de J entre o esôfago e o duodeno. Armazena o alimento, mistura-o com o suco gástrico e libera o quimo aos poucos para o intestino delgado.",
  funcao: [
    "As células parietais secretam ácido clorídrico (HCl) e fator intrínseco, necessário para absorver a vitamina B12.",
    "As células principais liberam pepsinogênio, ativado em pepsina no meio ácido, que inicia a digestão das proteínas.",
    "As células mucosas protegem a parede com uma camada de muco e bicarbonato.",
    "As contrações da musculatura trituram e misturam o conteúdo, e o piloro controla a saída.",
  ],
  clinica: [
    "Gastrite e úlcera péptica, frequentemente associadas à bactéria Helicobacter pylori e ao uso de anti-inflamatórios.",
    "Refluxo gastroesofágico (DRGE): o conteúdo ácido sobe para o esôfago.",
    "Câncer gástrico, associado a H. pylori, dieta e fatores genéticos.",
    "Exame: endoscopia digestiva alta.",
  ],
  dados: [
    ["pH do suco gástrico", "≈ 1,5 a 3,5"],
    ["Capacidade", "≈ 50 mL (vazio) a mais de 1 L"],
    ["Esvaziamento de uma refeição", "2 a 4 horas"],
    ["Regiões", "cárdia, fundo, corpo, antro, piloro"],
  ],
  termos: ["quimo", "piloro", "pepsina", "suco gástrico"],
});

def("UBERON_0001264", "Pâncreas", "pancreas", "digestorio", "corpo", {
  resumo:
    "Glândula alongada atrás do estômago, com função dupla: exócrina (enzimas digestivas) e endócrina (hormônios que controlam a glicose).",
  funcao: [
    "Células acinares liberam amilase, lipase e proteases (como o tripsinogênio) pelo ducto pancreático até o duodeno.",
    "Células dos ductos secretam bicarbonato, que neutraliza o ácido vindo do estômago.",
    "As ilhotas de Langerhans produzem insulina (células beta), glucagon (alfa) e somatostatina (delta).",
    "A insulina reduz a glicemia; o glucagon a eleva.",
  ],
  clinica: [
    "Diabetes mellitus tipo 1 (destruição autoimune das células beta) e tipo 2 (resistência à insulina).",
    "Pancreatite aguda, em geral por cálculos biliares ou álcool.",
    "Câncer de pâncreas, frequentemente diagnosticado tarde.",
    "Exames: glicemia, hemoglobina glicada, amilase e lipase no sangue.",
  ],
  dados: [
    ["Comprimento", "12 a 15 cm"],
    ["Peso", "≈ 80 a 100 g"],
    ["Ilhotas de Langerhans", "≈ 1 milhão"],
    ["Posição", "Retroperitoneal"],
  ],
  termos: ["insulina", "glucagon", "ilhota", "ducto pancreático"],
});

def("UBERON_0002108", "Intestino delgado", "small intestine", "digestorio", "corpo", {
  resumo:
    "Tubo de vários metros entre o estômago e o intestino grosso, dividido em duodeno, jejuno e íleo. É onde acontece a maior parte da digestão química e da absorção de nutrientes.",
  funcao: [
    "O duodeno recebe a bile e o suco pancreático e neutraliza o ácido do estômago.",
    "O jejuno absorve a maior parte de açúcares, aminoácidos e gorduras.",
    "O íleo absorve a vitamina B12 e os sais biliares.",
    "Pregas, vilosidades e microvilosidades ampliam muito a superfície de absorção.",
    "Enzimas da borda em escova, como a lactase, completam a digestão dos açúcares.",
  ],
  clinica: [
    "Doença celíaca (reação ao glúten) e intolerância à lactose (deficiência de lactase).",
    "Doença de Crohn, que pode afetar qualquer segmento e é frequente no íleo.",
    "Obstrução intestinal: dor em cólica, vômitos e distensão.",
  ],
  dados: [
    ["Comprimento", "≈ 6 m (varia com o método)"],
    ["Diâmetro", "≈ 2,5 a 3 cm"],
    ["Trânsito", "3 a 5 horas"],
  ],
  termos: ["vilosidade", "jejuno", "quilo"],
});

def("UBERON_0001155", "Intestino grosso (cólon)", "colon", "digestorio", "corpo", {
  resumo:
    "Parte final do tubo digestório, com cerca de 1,5 m: ceco, cólons ascendente, transverso, descendente e sigmoide, reto e canal anal. Forma e armazena as fezes.",
  funcao: [
    "Absorve água e eletrólitos do conteúdo que chega do intestino delgado.",
    "Abriga trilhões de bactérias (microbiota) que fermentam fibras, produzem ácidos graxos de cadeia curta e vitamina K.",
    "Movimentos de massa levam as fezes ao reto, e a defecação é coordenada pelos esfíncteres.",
  ],
  clinica: [
    "Câncer colorretal: o rastreamento (colonoscopia ou pesquisa de sangue oculto) começa entre 45 e 50 anos, conforme as diretrizes.",
    "Diverticulite, retocolite ulcerativa e síndrome do intestino irritável.",
    "Constipação e diarreia são queixas muito comuns.",
  ],
  dados: [
    ["Comprimento", "≈ 1,5 m"],
    ["Trânsito", "≈ 1 a 2 dias"],
  ],
});

def("UBERON_0001153", "Ceco", "caecum", "digestorio", "corpo", {
  resumo: "Bolsa que inicia o intestino grosso, na fossa ilíaca direita. Recebe o conteúdo do íleo pela valva ileocecal.",
  funcao: ["Dele sai o apêndice vermiforme. Começa ali a absorção de água e a fermentação bacteriana."],
  clinica: ["A inflamação do íleo terminal e do ceco é típica da doença de Crohn."],
});

def("UBERON_0001154", "Apêndice", "appendix", "digestorio", "corpo", {
  resumo: "Pequeno tubo em fundo cego, com cerca de 9 cm, preso ao ceco.",
  funcao: ["Tem tecido linfoide e pode servir de reservatório para a microbiota intestinal."],
  clinica: [
    "Apendicite aguda: inflamação que causa dor que migra para a fossa ilíaca direita, febre e náuseas. O tratamento é cirúrgico.",
  ],
});

def("UBERON_0002116", "Íleo", "ileum", "digestorio", "corpo", {
  resumo: "Última porção do intestino delgado, terminando na valva ileocecal.",
  funcao: ["Absorve vitamina B12 e sais biliares, que retornam ao fígado (circulação êntero-hepática)."],
  clinica: ["A doença de Crohn costuma afetar o íleo terminal. A ressecção do íleo pode causar deficiência de B12."],
});

def("UBERON_0002114", "Duodeno", "duodenum", "digestorio", "corpo", {
  resumo: "Primeira porção do intestino delgado, em forma de C em volta da cabeça do pâncreas.",
  funcao: [
    "Recebe o quimo do estômago, a bile e o suco pancreático.",
    "Ali ocorre a absorção de ferro e de cálcio.",
  ],
  clinica: ["Úlcera duodenal, em geral associada ao H. pylori."],
  dados: [["Comprimento", "≈ 25 cm"]],
});

def("UBERON_0001052", "Reto", "rectum", "digestorio", "corpo", {
  resumo: "Porção final do intestino grosso, antes do canal anal, com cerca de 12 cm.",
  funcao: ["Armazena as fezes até a defecação. A distensão da parede desperta a vontade de evacuar."],
  clinica: ["Hemorroidas, fissuras anais e câncer colorretal. O toque retal e a colonoscopia fazem parte da avaliação."],
});

def("UBERON_0002110", "Vesícula biliar", "gall bladder", "digestorio", "corpo", {
  resumo: "Bolsa em formato de pera sob o fígado que armazena e concentra a bile.",
  funcao: [
    "Com a chegada de gordura ao duodeno, a colecistocinina (CCK) faz a vesícula se contrair e liberar a bile.",
    "A bile é produzida pelo fígado continuamente; a vesícula apenas a armazena.",
  ],
  clinica: [
    "Cálculos biliares (colelitíase): podem causar cólica biliar, colecistite e pancreatite.",
    "A retirada da vesícula (colecistectomia) é uma cirurgia comum, e a pessoa vive normalmente sem ela.",
  ],
  dados: [["Capacidade", "≈ 30 a 50 mL"]],
});

def("UBERON_0001043", "Esôfago", "esophagus", "digestorio", "corpo", {
  resumo: "Tubo muscular que leva o alimento da faringe ao estômago, atrás da traqueia.",
  funcao: [
    "O peristaltismo, uma onda de contração, empurra o bolo alimentar mesmo na posição deitada.",
    "Os esfíncteres esofágicos superior e inferior controlam a entrada e a saída.",
  ],
  clinica: [
    "Doença do refluxo, que pode causar esofagite e esôfago de Barrett.",
    "Acalasia: o esfíncter inferior não relaxa e o alimento fica retido.",
  ],
  dados: [["Comprimento", "≈ 25 cm"]],
});

def("UBERON_0007650", "Junção gastroesofágica", "gastroesophageal junction", "digestorio", "corpo", {
  resumo: "Transição entre o esôfago e o estômago, onde fica o esfíncter esofágico inferior.",
  funcao: ["Evita o refluxo do conteúdo ácido do estômago para o esôfago."],
  clinica: ["O relaxamento inadequado do esfíncter causa refluxo. Alterações crônicas podem levar ao esôfago de Barrett."],
});

def("UBERON_0001723", "Língua", "tongue", "digestorio", "corpo", {
  resumo: "Órgão muscular da cavidade oral coberto por papilas gustativas.",
  funcao: [
    "Percebe os sabores doce, salgado, azedo, amargo e umami.",
    "Participa da mastigação, da deglutição e da fala. O nervo hipoglosso (XII) comanda seus movimentos.",
  ],
  clinica: ["Glossite, candidíase oral e câncer de língua. Alterações na cor ou lesões que não cicatrizam merecem avaliação."],
});

def("UBERON_0000167", "Cavidade oral", "oral cavity", "digestorio", "corpo", {
  resumo: "A boca: início do tubo digestório, com dentes, língua e glândulas salivares.",
  funcao: ["A mastigação tritura o alimento e a saliva inicia a digestão do amido com a amilase salivar."],
  clinica: ["Cárie, doença periodontal e câncer de boca."],
});

def("UBERON_0000341", "Garganta (faringe)", "throat", "digestorio", "corpo", {
  resumo: "Passagem comum para o ar e para o alimento, entre a boca e o nariz, de um lado, e a laringe e o esôfago, do outro.",
  funcao: ["A epiglote fecha a laringe na deglutição, desviando o alimento para o esôfago."],
  clinica: ["Faringite e amigdalite são causas frequentes de dor de garganta."],
});

def("UBERON_0001044", "Glândula salivar", "salivary gland", "digestorio", "corpo", {
  resumo: "Glândulas que produzem a saliva. As três principais são a parótida, a submandibular e a sublingual.",
  funcao: ["Produzem cerca de 1 litro de saliva por dia, que umedece o alimento, protege os dentes e inicia a digestão do amido."],
  clinica: ["Cálculos salivares, infecções e tumores."],
});

def("UBERON_0001831", "Glândula parótida", "parotid gland", "digestorio", "corpo", {
  resumo: "Maior glândula salivar, à frente e abaixo da orelha. Produz saliva aquosa, rica em amilase.",
  funcao: ["O nervo facial atravessa a glândula, o que torna sua cirurgia delicada."],
  clinica: ["A caxumba (parotidite viral) inflama a parótida e causa inchaço da face."],
});

def("UBERON_0001736", "Glândula submandibular", "submandibular gland", "digestorio", "corpo", {
  resumo: "Glândula salivar sob a mandíbula, que produz saliva mista, com muco e enzimas.",
  funcao: ["Responde por grande parte da saliva produzida em repouso."],
  clinica: ["É a glândula mais afetada por cálculos salivares (sialolitíase)."],
});

/* =====================================================================
   ENDÓCRINO
   ===================================================================== */

def("UBERON_0002046", "Tireoide", "thyroid gland", "endocrino", "corpo", {
  resumo:
    "Glândula em forma de borboleta, na frente do pescoço, abaixo da laringe. Regula o metabolismo do corpo.",
  funcao: [
    "Produz os hormônios T3 e T4, que dependem de iodo e controlam o gasto de energia, a temperatura e a frequência cardíaca.",
    "A hipófise comanda a glândula pelo TSH, em um circuito de retroalimentação negativa.",
    "As células C produzem calcitonina, que participa do controle do cálcio.",
  ],
  clinica: [
    "Hipotireoidismo (cansaço, ganho de peso, intolerância ao frio), frequentemente por tireoidite de Hashimoto.",
    "Hipertireoidismo (perda de peso, palpitações), como na doença de Graves.",
    "Nódulos são comuns, e a maioria é benigna. O exame inicial é a dosagem de TSH e T4 livre.",
  ],
  dados: [
    ["Peso", "≈ 20 a 25 g"],
    ["Hormônios", "T3, T4, calcitonina"],
    ["Comando", "TSH (hipófise)"],
  ],
  termos: ["TSH", "iodo", "T3 / T4"],
});

def("UBERON_0002369", "Glândula adrenal", "adrenal gland", "endocrino", "corpo", {
  resumo: "Par de glândulas sobre o polo superior dos rins, com duas partes: o córtex e a medula.",
  funcao: [
    "O córtex produz aldosterona (sódio e pressão), cortisol (estresse e glicose) e androgênios.",
    "A medula produz adrenalina e noradrenalina, os hormônios da resposta de luta ou fuga.",
  ],
  clinica: [
    "Doença de Addison (falta de cortisol), síndrome de Cushing (excesso de cortisol) e feocromocitoma (tumor da medula que causa picos de pressão).",
  ],
  dados: [["Peso (cada)", "≈ 4 a 5 g"]],
});

def("UBERON_0000007", "Hipófise", "pituitary gland", "endocrino", "corpo", {
  resumo:
    "Glândula do tamanho de uma ervilha, na sela turca, logo abaixo do hipotálamo. É chamada de glândula mestra por comandar outras glândulas.",
  funcao: [
    "A adeno-hipófise (anterior) produz GH, TSH, ACTH, FSH, LH e prolactina.",
    "A neuro-hipófise (posterior) libera ocitocina e ADH, produzidos no hipotálamo.",
    "Seu funcionamento é controlado pelos hormônios liberadores do hipotálamo.",
  ],
  clinica: [
    "Adenomas hipofisários são tumores geralmente benignos. Podem produzir hormônio em excesso (como a prolactina) ou comprimir o quiasma óptico, causando perda do campo visual lateral.",
  ],
  dados: [["Peso", "≈ 0,5 g"]],
});

/* =====================================================================
   URINÁRIO
   ===================================================================== */

def("UBERON_0002113", "Rim", "kidney", "urinario", "corpo", {
  resumo:
    "Par de órgãos em forma de feijão, no retroperitônio, de cada lado da coluna. Filtram o sangue, ajustam a composição de água e sais do corpo e produzem a urina.",
  funcao: [
    "Cada rim tem cerca de 1 milhão de néfrons. Cada néfron filtra o plasma no glomérulo e ajusta o filtrado nos túbulos.",
    "Regulam água, sódio, potássio e o equilíbrio ácido-base.",
    "Liberam renina, participando do controle da pressão arterial.",
    "Produzem eritropoietina (que estimula a formação de hemácias) e ativam a vitamina D.",
  ],
  clinica: [
    "Doença renal crônica, cujas causas mais comuns são diabetes e hipertensão.",
    "Litíase renal (pedras), com cólica intensa. Infecção urinária pode subir e causar pielonefrite.",
    "Exames: creatinina, ureia, taxa de filtração glomerular estimada e exame de urina.",
  ],
  dados: [
    ["Comprimento", "≈ 10 a 12 cm"],
    ["Peso (cada)", "120 a 170 g"],
    ["Fluxo sanguíneo", "≈ 20 a 25% do débito cardíaco"],
    ["Filtração glomerular normal", "≈ 90 a 120 mL/min/1,73 m²"],
    ["Plasma filtrado por dia", "≈ 180 L"],
    ["Urina por dia", "1 a 2 L"],
  ],
  termos: ["néfron", "glomérulo", "creatinina", "ureter"],
});

def("UBERON_0001225", "Córtex renal", "renal cortex", "urinario", "corpo", {
  resumo: "Camada externa do rim, onde ficam os glomérulos e a maior parte dos túbulos contorcidos.",
  funcao: ["É onde acontece a filtração do sangue, a primeira etapa da formação da urina."],
  clinica: ["Nas glomerulonefrites, a inflamação dos glomérulos do córtex causa sangue e proteína na urina."],
});

def("UBERON_0001255", "Bexiga urinária", "urinary bladder", "urinario", "corpo", {
  resumo: "Reservatório muscular na pelve que armazena a urina vinda dos ureteres até a micção.",
  funcao: [
    "O músculo detrusor relaxa para armazenar e contrai para esvaziar. A vontade de urinar surge com 150 a 300 mL.",
    "É revestida por urotélio, um epitélio que suporta o contato com a urina.",
  ],
  clinica: ["Infecção urinária (cistite), bexiga hiperativa, retenção urinária e câncer de bexiga."],
  dados: [["Capacidade", "≈ 400 a 600 mL"]],
});

/* =====================================================================
   REPRODUTOR (vista masculina)
   ===================================================================== */

def("UBERON_0002367", "Próstata", "prostate gland", "reprodutor", "corpo", {
  resumo: "Glândula do tamanho de uma noz, abaixo da bexiga e em volta da uretra.",
  funcao: ["Produz parte do líquido seminal, que nutre e protege os espermatozoides."],
  clinica: [
    "Hiperplasia prostática benigna, que causa jato fraco e levantar à noite para urinar.",
    "Câncer de próstata. A decisão sobre rastreamento com PSA deve ser conversada com o médico.",
  ],
});

def("UBERON_0000473", "Testículo", "testis", "reprodutor", "corpo", {
  resumo: "Gônada masculina, alojada no escroto, onde ficam um pouco abaixo da temperatura do corpo.",
  funcao: ["Produz espermatozoides nos túbulos seminíferos e testosterona nas células de Leydig."],
  clinica: ["Torção testicular (emergência cirúrgica), criptorquidia e câncer de testículo, mais comum em jovens."],
});

def("UBERON_0001301", "Epidídimo", "epididymis", "reprodutor", "corpo", {
  resumo: "Tubo muito enrolado atrás de cada testículo.",
  funcao: ["Os espermatozoides amadurecem e ficam armazenados ali. Esticado, o tubo teria cerca de 6 m."],
  clinica: ["Epididimite: inflamação, em geral por infecção."],
});

def("UBERON_0001000", "Ducto deferente", "vas deferens", "reprodutor", "corpo", {
  resumo: "Ducto muscular que leva os espermatozoides do epidídimo até a uretra.",
  funcao: ["Contrações de sua parede empurram os espermatozoides na ejaculação."],
  clinica: ["A vasectomia é o corte ou o bloqueio desse ducto como método contraceptivo."],
});

def("UBERON_0000998", "Vesícula seminal", "seminal vesicle", "reprodutor", "corpo", {
  resumo: "Par de glândulas atrás da bexiga.",
  funcao: ["Produzem a maior parte do líquido seminal, rico em frutose, que nutre os espermatozoides."],
  clinica: ["Podem ser afetadas por infecções e, mais raramente, por tumores."],
});

def("UBERON_0000989", "Pênis", "penis", "reprodutor", "corpo", {
  resumo: "Órgão genital externo masculino, que também conduz a urina.",
  funcao: ["A ereção ocorre pelo enchimento de sangue dos corpos cavernosos."],
  clinica: ["Disfunção erétil, fimose e doença de Peyronie."],
});

def("UBERON_0000310", "Mama", "breast", "reprodutor", "corpo", {
  resumo: "Glândula mamária, presente em ambos os sexos e mais desenvolvida na mulher.",
  funcao: ["Produz leite sob a ação da prolactina, e a ocitocina promove sua ejeção."],
  clinica: ["O câncer de mama é muito comum. Mamografia e autoexame ajudam na detecção precoce."],
});

/* =====================================================================
   LINFÁTICO E IMUNE
   ===================================================================== */

def("UBERON_0002106", "Baço", "spleen", "linfatico", "corpo", {
  resumo:
    "Maior órgão linfoide do corpo, no quadrante superior esquerdo do abdome, protegido pelas costelas 9 a 11.",
  funcao: [
    "A polpa branca abriga linfócitos e participa da resposta imune ao sangue.",
    "A polpa vermelha filtra o sangue e remove hemácias velhas ou danificadas.",
    "Armazena plaquetas e, na vida fetal, produz células do sangue.",
  ],
  clinica: [
    "Esplenomegalia (baço aumentado) em infecções, doenças do fígado e doenças do sangue.",
    "Ruptura por trauma abdominal pode causar hemorragia grave. Sem o baço, aumenta o risco de infecções por bactérias encapsuladas, por isso há vacinas específicas.",
  ],
  dados: [
    ["Peso", "≈ 150 g"],
    ["Comprimento", "≈ 12 cm"],
  ],
});

def("UBERON_0000029", "Linfonodo", "lymph node", "linfatico", "corpo", {
  resumo: "Pequenos órgãos em forma de feijão, espalhados pelo corpo, que filtram a linfa e abrigam células de defesa.",
  funcao: ["Os linfócitos B e T encontram antígenos aqui e iniciam a resposta imune."],
  clinica: [
    "Linfonodos aumentados (linfadenopatia) são comuns em infecções. Se persistirem, endurecidos ou sem dor, precisam de investigação.",
  ],
});

def("UBERON_0002371", "Medula óssea", "bone marrow", "linfatico", "corpo", {
  resumo: "Tecido esponjoso dentro dos ossos, onde as células do sangue são formadas.",
  funcao: [
    "A medula vermelha produz hemácias, leucócitos e plaquetas (hematopoese) a partir de células-tronco.",
    "A medula amarela armazena gordura.",
  ],
  clinica: ["Leucemias, anemia aplástica e mieloma. O transplante de medula pode curar algumas dessas doenças."],
});

def("UBERON_0002372", "Tonsila", "tonsil", "linfatico", "corpo", {
  resumo: "Tecido linfoide na faringe que forma parte de um anel de defesa na entrada das vias aéreas e digestivas.",
  funcao: ["Entram em contato precoce com microrganismos inalados ou ingeridos e ajudam a treinar o sistema imune."],
  clinica: ["Amigdalite, em geral viral e às vezes bacteriana (estreptococo). A retirada é indicada em casos recorrentes ou obstrutivos."],
});

/* =====================================================================
   MUSCULOESQUELÉTICO
   ===================================================================== */

def("UBERON_0001134", "Músculo esquelético", "skeletal muscle", "musculoesqueletico", "corpo", {
  resumo: "Músculo estriado de contração voluntária, preso aos ossos por tendões.",
  funcao: ["A contração resulta do deslizamento de filamentos de actina e miosina nas fibras.", "Responde por cerca de 40% do peso corporal."],
  clinica: ["Sarcopenia (perda de massa muscular com a idade), distrofias musculares e rabdomiólise."],
});

def("UBERON_00024818", "Osso", "bone", "musculoesqueletico", "corpo", {
  resumo: "Tecido mineralizado, rico em cálcio e fosfato, que forma o esqueleto.",
  funcao: [
    "Sustenta o corpo, protege órgãos, serve de alavanca para os músculos, armazena cálcio e abriga a medula óssea.",
    "O adulto tem 206 ossos. O osso é remodelado a vida toda.",
  ],
  clinica: ["Osteoporose (perda de massa óssea) e fraturas. Cálcio, vitamina D e exercício com carga protegem o osso."],
});

def("UBERON_0007844", "Cartilagem", "cartilage", "musculoesqueletico", "corpo", {
  resumo: "Tecido firme e flexível, sem vasos sanguíneos, que reveste as articulações e forma estruturas como o nariz e a orelha.",
  funcao: ["Amortece o impacto e reduz o atrito nas articulações."],
  clinica: ["Na osteoartrite, a cartilagem se desgasta. Como não tem vasos, a recuperação é lenta e limitada."],
});

/* =====================================================================
   SENTIDOS
   ===================================================================== */

def("UBERON_0000970", "Olho", "eye", "sentidos", "corpo", {
  resumo: "Órgão da visão, com cerca de 2,4 cm de diâmetro, que transforma luz em sinais nervosos.",
  funcao: [
    "A córnea e o cristalino focalizam a luz na retina.",
    "Na retina, os cones (cores e detalhe) e os bastonetes (pouca luz) geram sinais que seguem pelo nervo óptico.",
    "A íris regula a quantidade de luz pela pupila.",
  ],
  clinica: ["Miopia, hipermetropia e astigmatismo (erros de refração), catarata e glaucoma."],
});

/* =====================================================================
   TEGUMENTAR
   ===================================================================== */

def("UBERON_0000014", "Pele", "zone of skin", "tegumentar", "corpo", {
  resumo:
    "Maior órgão do corpo, que o reveste por completo. Forma uma barreira entre o meio interno e o ambiente.",
  funcao: [
    "Três camadas: epiderme (externa, sem vasos), derme (com vasos, nervos e glândulas) e hipoderme (gordura, em profundidade).",
    "Protege contra microrganismos, perda de água, atrito e radiação ultravioleta.",
    "Regula a temperatura do corpo por meio do suor e da dilatação ou contração dos vasos.",
    "Contém receptores de tato, pressão, dor e temperatura.",
    "Sintetiza vitamina D quando exposta à luz solar.",
  ],
  clinica: [
    "Câncer de pele: o carcinoma basocelular é o mais comum e o melanoma é o mais grave. Protetor solar e a avaliação de pintas que mudam de forma ou cor ajudam na prevenção e no diagnóstico precoce.",
    "Dermatite atópica, psoríase, acne e infecções cutâneas.",
    "Queimaduras são classificadas conforme a profundidade e a área atingida.",
  ],
  dados: [
    ["Área (adulto)", "≈ 1,5 a 2 m²"],
    ["Peso", "≈ 15% do peso corporal"],
    ["Espessura", "≈ 1 a 4 mm"],
    ["Renovação da epiderme", "≈ 4 semanas"],
  ],
  termos: ["epiderme", "derme", "melanina", "queratina"],
});

/* =====================================================================
   TECIDOS GERAIS
   ===================================================================== */

def("UBERON_0001013", "Tecido adiposo", "adipose tissue", "tecidos", "corpo", {
  resumo: "Tecido que armazena energia na forma de gordura.",
  funcao: ["Reserva energética, isolante térmico e amortecedor. Também produz hormônios, como a leptina.", "O tecido marrom produz calor (termogênese)."],
  clinica: ["O excesso de gordura visceral aumenta o risco de diabetes tipo 2 e doenças do coração."],
});

def("UBERON_0001135", "Músculo liso", "smooth muscle", "tecidos", "corpo", {
  resumo: "Músculo de contração involuntária, sem estrias, nas paredes de vasos e órgãos ocos.",
  funcao: ["Controlado pelo sistema nervoso autônomo, regula o calibre dos vasos, o peristaltismo e o esvaziamento da bexiga."],
  clinica: ["Seu relaxamento ou contração inadequados participam da hipertensão e da asma."],
});

def("UBERON_0001021", "Nervo", "nerve", "tecidos", "corpo", {
  resumo: "Feixe de axônios do sistema nervoso periférico que liga o sistema nervoso central ao resto do corpo.",
  funcao: ["Leva informação sensitiva ao encéfalo e comandos motores aos músculos."],
  clinica: ["Neuropatia periférica (como no diabetes) e compressões, como a síndrome do túnel do carpo."],
});

/* =====================================================================
   NERVOSO: corpo e medula
   ===================================================================== */

def("UBERON_0000955", "Encéfalo", "brain", "nervoso", "corpo", {
  resumo:
    "Centro de controle do sistema nervoso, protegido pelo crânio e pelas meninges e banhado por líquido cerebrospinal. Integra sensações, comanda movimentos e sustenta pensamento, memória e emoção.",
  funcao: [
    "Cérebro (hemisférios): cognição, linguagem e movimento voluntário.",
    "Diencéfalo (tálamo e hipotálamo): relé sensorial e controle da homeostase.",
    "Tronco encefálico (mesencéfalo, ponte e bulbo): funções vitais, como respiração e ritmo cardíaco.",
    "Cerebelo: coordenação e equilíbrio.",
    "Consome cerca de 20% da energia do corpo em repouso.",
  ],
  clinica: [
    "AVC isquêmico (obstrução) e hemorrágico (ruptura de vaso).",
    "Epilepsia, demências (como a doença de Alzheimer) e traumatismo cranioencefálico.",
    "Exames: tomografia, ressonância magnética e eletroencefalograma.",
  ],
  dados: [
    ["Peso", "≈ 1,3 a 1,4 kg"],
    ["Neurônios", "≈ 86 bilhões"],
    ["Consumo de energia", "≈ 20% (com ≈ 2% da massa)"],
    ["Fluxo sanguíneo", "≈ 15% do débito cardíaco"],
    ["Camadas das meninges", "3"],
  ],
  termos: ["neurônio", "sinapse", "substância cinzenta", "líquor"],
  abrirVista: "encefalo",
});

def("UBERON_0002240", "Medula espinhal", "spinal cord", "nervoso", "corpo", {
  resumo: "Cordão de tecido nervoso dentro do canal vertebral, que liga o encéfalo ao corpo.",
  funcao: [
    "Vias ascendentes levam sensações ao encéfalo e vias descendentes levam comandos aos músculos.",
    "Dela saem 31 pares de nervos espinais. Também coordena reflexos, como o patelar.",
  ],
  clinica: ["Lesões da medula causam perda de movimento (paralisia) e de sensibilidade abaixo do nível atingido."],
  dados: [
    ["Comprimento", "≈ 45 cm"],
    ["Termina em", "L1 a L2 (cone medular)"],
    ["Nervos espinais", "31 pares"],
  ],
});

def("UBERON_0002245", "Hemisfério cerebelar", "cerebellar hemisphere", "nervoso", "corpo", {
  resumo: "Porções laterais do cerebelo, de cada lado do verme.",
  funcao: ["Coordenam movimentos finos dos membros do mesmo lado do corpo."],
  clinica: ["Lesões causam ataxia: movimentos descoordenados, tremor ao alcançar objetos e marcha instável."],
});

/* =====================================================================
   NERVOSO: cérebro em detalhe
   ===================================================================== */

def("UBERON_0000956", "Córtex cerebral", "cerebral cortex", "nervoso", "encefalo", {
  resumo:
    "Camada externa de substância cinzenta dos hemisférios, com 2 a 4 mm de espessura. É dobrada em giros e sulcos, o que aumenta a área sem aumentar o volume do crânio.",
  funcao: [
    "O neocórtex tem seis camadas de neurônios, com áreas sensoriais, motoras e de associação.",
    "Divide-se em quatro lobos: frontal, parietal, temporal e occipital.",
    "É a sede da consciência, da linguagem, do planejamento e da percepção.",
  ],
  clinica: [
    "Um AVC no córtex causa déficits específicos, como afasia, fraqueza de um lado do corpo ou negligência.",
    "Epilepsias focais e atrofia cortical nas demências.",
  ],
  dados: [
    ["Espessura", "≈ 2 a 4 mm"],
    ["Área desdobrada", "≈ 2.000 a 2.500 cm²"],
    ["Neurônios corticais", "≈ 16 bilhões"],
    ["Camadas (neocórtex)", "6"],
  ],
  termos: ["giro", "sulco", "neocórtex", "lobo"],
});

def("UBERON_0001870", "Córtex frontal", "frontal cortex", "nervoso", "encefalo", {
  resumo: "Região anterior do cérebro, a maior em tamanho, responsável por movimento voluntário, fala e planejamento.",
  funcao: [
    "O córtex motor primário, no giro pré-central, comanda os músculos voluntários.",
    "A área de Broca, no hemisfério dominante, organiza a produção da fala.",
    "A porção anterior (pré-frontal) trata de planejamento e decisões.",
  ],
  clinica: [
    "Afasia de Broca: compreende, mas fala com dificuldade.",
    "O caso de Phineas Gage (1848), que mudou de personalidade após lesão frontal, é um clássico da neurologia.",
    "Lesões podem causar apatia ou perda de inibição.",
  ],
});

def("UBERON_0000451", "Córtex pré-frontal", "prefrontal cortex", "nervoso", "encefalo", {
  resumo: "Parte anterior do lobo frontal, ligada às funções executivas: o que permite planejar, decidir e controlar impulsos.",
  funcao: [
    "Memória de trabalho: manter e manipular informação por alguns segundos.",
    "Tomada de decisão, atenção sustentada e regulação das emoções.",
    "Continua amadurecendo até o início da vida adulta, em torno dos 25 anos.",
  ],
  clinica: ["Está implicado no TDAH, na demência frontotemporal e na esquizofrenia."],
});

def("UBERON_0002702", "Giro frontal médio", "middle frontal gyrus", "nervoso", "encefalo", {
  resumo: "Faixa de córtex no lobo frontal, entre os giros frontais superior e inferior. Inclui parte do córtex pré-frontal dorsolateral.",
  funcao: ["Participa da atenção, da memória de trabalho e do redirecionamento do foco."],
  clinica: ["Alterações de sua atividade são estudadas em depressão e TDAH."],
});

def("UBERON_0001872", "Lobo parietal", "parietal lobe", "nervoso", "encefalo", {
  resumo: "Lobo no topo e atrás do cérebro, que integra sensações do corpo com a noção de espaço.",
  funcao: [
    "O giro pós-central é o córtex somatossensorial primário: tato, dor, temperatura e posição do corpo.",
    "Integra informação visual e do corpo para guiar o movimento e a atenção ao espaço.",
  ],
  clinica: [
    "Negligência espacial: lesão do parietal direito faz a pessoa ignorar o lado esquerdo do espaço.",
    "Síndrome de Gerstmann (lesão parietal esquerda): dificuldade para calcular, escrever, distinguir direita e esquerda e reconhecer os dedos.",
  ],
});

def("UBERON_0001871", "Lobo temporal", "temporal lobe", "nervoso", "encefalo", {
  resumo: "Lobo na lateral do cérebro, abaixo da fissura lateral. Processa som, linguagem e memória.",
  funcao: [
    "O córtex auditivo primário recebe os sinais do som, no giro temporal superior.",
    "A área de Wernicke, no hemisfério dominante, é central para a compreensão da linguagem.",
    "A região medial, com hipocampo e amígdala, forma memórias e emoções.",
    "O giro fusiforme participa do reconhecimento de rostos.",
  ],
  clinica: [
    "Afasia de Wernicke: fala fluente, mas sem sentido, e dificuldade de compreender.",
    "Epilepsia do lobo temporal é a forma focal mais comum em adultos.",
  ],
});

def("UBERON_0002771", "Giro temporal médio", "middle temporal gyrus", "nervoso", "encefalo", {
  resumo: "Giro na parte lateral do lobo temporal, entre os giros temporais superior e inferior.",
  funcao: ["Envolvido no significado das palavras e na percepção de movimento visual."],
  clinica: ["A atrofia da região temporal anterior ocorre em doenças como a demência semântica."],
});

def("UBERON_0002021", "Lobo occipital", "occipital lobe", "nervoso", "encefalo", {
  resumo: "Lobo na parte posterior do cérebro, dedicado quase por completo à visão.",
  funcao: [
    "O córtex visual primário (V1) fica ao longo do sulco calcarino e recebe a informação vinda da retina pelo tálamo.",
    "Áreas vizinhas processam forma, cor e movimento.",
  ],
  clinica: [
    "Lesão de um lado causa hemianopsia homônima: perda do mesmo lado do campo visual nos dois olhos.",
    "A aura visual da enxaqueca tem origem nessa região.",
  ],
});

def("UBERON_0003027", "Córtex cingulado", "cingulate cortex", "nervoso", "encefalo", {
  resumo: "Faixa de córtex acima do corpo caloso, que liga o sistema límbico ao córtex.",
  funcao: ["Participa da emoção, da dor, da atenção e do monitoramento de erros."],
  clinica: ["É alvo de estudo em depressão, TOC e dor crônica."],
});

def("UBERON_0002421", "Hipocampo", "hippocampus", "nervoso", "encefalo", {
  resumo:
    "Estrutura em forma de cavalo-marinho no lobo temporal medial. É essencial para formar novas memórias e para a navegação no espaço.",
  funcao: [
    "Consolida memórias declarativas, tanto episódicas (o que vivi) quanto semânticas (o que sei).",
    "Contém células de lugar, que representam a posição do animal no ambiente.",
    "Recebe informação do córtex entorrinal e a devolve ao córtex, onde as memórias de longo prazo são armazenadas.",
    "A neurogênese no giro denteado persiste em adultos, embora a extensão em humanos seja debatida.",
  ],
  clinica: [
    "A doença de Alzheimer costuma afetar o hipocampo cedo, e por isso as primeiras queixas são de memória recente.",
    "O caso do paciente H.M., que perdeu a capacidade de formar novas memórias após a remoção bilateral do hipocampo, moldou a neurociência da memória.",
    "A esclerose hipocampal é causa frequente de epilepsia do lobo temporal.",
  ],
  dados: [
    ["Comprimento", "≈ 4 a 5 cm"],
    ["Subdivisões", "CA1 a CA4, giro denteado, subículo"],
    ["Localização", "Lobo temporal medial"],
  ],
  termos: ["memória declarativa", "células de lugar", "giro denteado"],
});

def("UBERON_0001876", "Amígdala", "amygdala", "nervoso", "encefalo", {
  resumo: "Conjunto de núcleos em forma de amêndoa no lobo temporal medial, junto ao hipocampo.",
  funcao: [
    "Detecta ameaças e participa do condicionamento do medo.",
    "Atribui valor emocional aos estímulos e reforça a memória de eventos emocionais, em conjunto com o hipocampo.",
    "Aciona respostas do corpo ao medo por meio do hipotálamo e do tronco encefálico.",
  ],
  clinica: [
    "Hiperreatividade da amígdala é associada a transtornos de ansiedade e ao estresse pós-traumático.",
    "Na rara doença de Urbach-Wiethe, a calcificação das amígdalas reduz a percepção do medo.",
  ],
  dados: [
    ["Tamanho", "≈ 1 a 2 cm"],
    ["Núcleos principais", "basolateral, central, corticomedial"],
  ],
});

def("UBERON_0001897", "Tálamo", "thalamus", "nervoso", "encefalo", {
  resumo: "Massa de substância cinzenta no centro do cérebro, acima do hipotálamo. Funciona como uma estação de retransmissão.",
  funcao: [
    "Quase toda informação sensorial passa pelo tálamo antes de chegar ao córtex. O olfato é a exceção.",
    "O corpo geniculado lateral retransmite a visão e o medial retransmite a audição.",
    "Participa da regulação do sono, da vigília e da atenção.",
  ],
  clinica: ["AVC talâmico pode causar perda de sensibilidade do lado oposto do corpo e dor central."],
});

def("UBERON_0001898", "Hipotálamo", "hypothalamus", "nervoso", "encefalo", {
  resumo: "Pequena região abaixo do tálamo, com cerca de 4 g, que mantém o equilíbrio interno do corpo (homeostase).",
  funcao: [
    "Regula a temperatura, a fome, a sede e o ciclo sono-vigília (núcleo supraquiasmático).",
    "Comanda a hipófise por hormônios liberadores (CRH, TRH, GnRH e GHRH).",
    "Produz ocitocina e ADH, liberados pela neuro-hipófise.",
    "Coordena a resposta ao estresse pelo eixo hipotálamo-hipófise-adrenal.",
  ],
  clinica: ["Diabetes insípido central (falta de ADH), distúrbios endócrinos e obesidade de origem hipotalâmica."],
  dados: [["Massa", "≈ 4 g"]],
});

def("UBERON_0001894", "Diencéfalo", "diencephalon", "nervoso", "encefalo", {
  resumo: "Região central do encéfalo entre os hemisférios e o tronco encefálico.",
  funcao: ["Reúne o tálamo, o hipotálamo, o epitálamo (com a glândula pineal) e o subtálamo."],
  clinica: ["Lesões podem afetar sono, temperatura, hormônios e a transmissão sensorial."],
});

def("UBERON_0001905", "Glândula pineal", "pineal gland", "endocrino", "encefalo", {
  resumo: "Pequena glândula em forma de pinha no centro do encéfalo.",
  funcao: [
    "Produz melatonina ao escurecer, o que sinaliza ao corpo que é noite.",
    "Está ligada ao relógio biológico, com informação da luz que vem da retina via núcleo supraquiasmático.",
  ],
  clinica: ["Calcifica com a idade e aparece nas tomografias. Tumores pineais são raros e podem causar hidrocefalia."],
  dados: [["Tamanho", "≈ 5 a 8 mm"]],
});

def("UBERON_0001896", "Bulbo (medula oblonga)", "medulla oblongata", "nervoso", "encefalo", {
  resumo: "Parte inferior do tronco encefálico, que continua com a medula espinhal ao nível do forame magno.",
  funcao: [
    "Abriga centros que controlam a respiração, a frequência cardíaca e a pressão arterial.",
    "Coordena reflexos como tosse, espirro, vômito e deglutição.",
    "Nas pirâmides, a maioria das fibras motoras cruza para o lado oposto, por isso cada hemisfério comanda o lado contrário do corpo.",
  ],
  clinica: [
    "AVC bulbar lateral (síndrome de Wallenberg): tontura, dificuldade para engolir e alteração da sensibilidade.",
    "Lesões extensas costumam ser fatais, e a herniação do cerebelo pode comprimir o bulbo.",
  ],
  dados: [["Comprimento", "≈ 3 cm"]],
});

def("UBERON_0002037", "Cerebelo", "cerebellum", "nervoso", "encefalo", {
  resumo:
    "Estrutura posterior e inferior, que ocupa cerca de 10% do volume do encéfalo, mas reúne a maior parte dos seus neurônios.",
  funcao: [
    "Coordena movimentos, ajustando força, direção e tempo.",
    "Mantém o equilíbrio e a postura.",
    "Participa do aprendizado motor, como andar de bicicleta.",
    "Também contribui para funções cognitivas e para o ajuste fino da atenção.",
  ],
  clinica: [
    "Ataxia cerebelar: marcha instável, tremor ao alcançar objetos e fala arrastada.",
    "O álcool em excesso afeta o cerebelo de forma aguda.",
  ],
  dados: [
    ["Volume", "≈ 10% do encéfalo"],
    ["Neurônios", "≈ 69 bilhões (cerca de 80% do total)"],
    ["Significado do nome", "pequeno cérebro"],
  ],
});

def("UBERON_0001873", "Núcleo caudado", "caudate nucleus", "nervoso", "encefalo", {
  resumo: "Núcleo em forma de C que acompanha o ventrículo lateral. Faz parte dos núcleos da base.",
  funcao: ["Participa do controle motor, do aprendizado e de comportamentos dirigidos a metas."],
  clinica: ["A degeneração do caudado e do putâmen é o marco da doença de Huntington."],
});

def("UBERON_0001874", "Putâmen", "putamen", "nervoso", "encefalo", {
  resumo: "Núcleo lateral dos núcleos da base. Junto com o caudado forma o estriado.",
  funcao: ["Atua na execução de movimentos e no aprendizado de hábitos."],
  clinica: ["Na doença de Parkinson, a falta de dopamina no putâmen está por trás da lentidão e da rigidez."],
});

def("UBERON_0001875", "Globo pálido", "globus pallidus", "nervoso", "encefalo", {
  resumo: "Núcleo medial ao putâmen. É a principal via de saída dos núcleos da base.",
  funcao: ["Inibe o tálamo e assim ajuda a selecionar quais movimentos serão liberados."],
  clinica: ["A estimulação cerebral profunda no globo pálido é usada em Parkinson avançado e distonias."],
});

def("UBERON_0002038", "Substância negra", "substantia nigra", "nervoso", "encefalo", {
  resumo: "Núcleo do mesencéfalo, escuro pela melanina de seus neurônios.",
  funcao: ["Neurônios dopaminérgicos da parte compacta enviam dopamina ao estriado e modulam o movimento."],
  clinica: ["Na doença de Parkinson, esses neurônios degeneram. A levodopa repõe o precursor da dopamina."],
});

def("UBERON_0001882", "Núcleo accumbens", "nucleus accumbens", "nervoso", "encefalo", {
  resumo: "Núcleo na base do estriado, central no circuito da recompensa.",
  funcao: ["Recebe dopamina da via mesolímbica e participa da motivação, do prazer e do reforço de comportamentos."],
  clinica: ["Está envolvido na dependência de substâncias e na anedonia (perda de prazer) da depressão."],
});

def("UBERON_0002148", "Lócus cerúleo", "locus ceruleus", "nervoso", "encefalo", {
  resumo: "Pequeno núcleo na ponte do tronco encefálico, a principal fonte de noradrenalina do encéfalo. O nome significa mancha azul.",
  funcao: ["Regula o estado de alerta, a atenção e a resposta ao estresse."],
  clinica: ["Sua degeneração começa cedo nas doenças de Alzheimer e de Parkinson."],
  dados: [["Neurônios", "≈ 15 a 20 mil de cada lado"]],
});

def("UBERON_0002360", "Meninges", "meninx", "nervoso", "encefalo", {
  resumo: "Três membranas que envolvem e protegem o encéfalo e a medula espinhal.",
  funcao: [
    "Dura-máter: a camada externa, espessa e resistente.",
    "Aracnoide: a camada média. O espaço subaracnóideo abaixo dela contém o líquido cerebrospinal.",
    "Pia-máter: a camada interna, aderida à superfície do cérebro.",
  ],
  clinica: [
    "Meningite: inflamação das meninges. A forma bacteriana é emergência médica.",
    "Hematoma epidural: sangue acima da dura, após trauma na têmpora. Hematoma subdural: abaixo da dura, mais comum em idosos.",
    "Hemorragia subaracnóidea, por ruptura de aneurisma, causa uma dor de cabeça súbita e intensa.",
  ],
  dados: [["Camadas", "3"]],
});

def("UBERON_0002285", "Ventrículo lateral", "telencephalic ventricle", "nervoso", "encefalo", {
  resumo: "Cavidades dentro dos hemisférios cerebrais, preenchidas por líquido cerebrospinal (líquor).",
  funcao: [
    "O plexo corioide produz o líquor, que amortece o encéfalo e leva nutrientes e resíduos.",
    "Os ventrículos laterais ligam-se ao terceiro e ao quarto ventrículo, formando um sistema de quatro cavidades.",
  ],
  clinica: ["Hidrocefalia: acúmulo de líquor com dilatação dos ventrículos. Pode ser tratada com uma derivação."],
  dados: [
    ["Líquor produzido", "≈ 500 mL/dia"],
    ["Volume total de líquor", "≈ 150 mL"],
    ["Ventrículos", "4"],
  ],
});
