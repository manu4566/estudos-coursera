# Atlas de anatomia em React

Versão em React e Vite do explorador de anatomia ([`anatomia-interativa`](../anatomia-interativa)), agora com o **corpo inteiro em 3D**.
O código foi gerado com o Claude Code e refinado por mim em iterações.

## Como rodar

```
npm install
npm run dev
```

Abra o endereço que o Vite mostrar. Para ver a versão de produção: `npm run build` e depois `npm run preview`.

> O modelo 3D é carregado com `fetch`, então **não abre com duplo clique** no `index.html`. É preciso o servidor do Vite.

## O que dá para fazer

### 2D

- Passe o mouse sobre a ilustração para identificar. Clique para abrir o painel (**Resumo, Função, Clínica e Dados**).
- Índice com busca (ignora acentos) e filtros por sistema. Vistas do **corpo** e do **encéfalo**.
- Onde existir a mesma estrutura no modelo 3D, aparece o botão **Ver em 3D**.

### 3D

- O corpo inteiro (BodyParts3D): **1.444 estruturas**, em 15 sistemas, com lado esquerdo e direito.
- **Camadas**: pele, músculos, esqueleto, órgãos, vasos e nervos. Cada camada só é baixada na primeira vez que é ligada.
- Arraste para girar, use a roda para aproximar, arraste com o botão direito para mover.
- Botões de **região** (cabeça, tronco, braços, pernas) e de **câmera** (frente, costas, esquerda, direita).
- A estrutura escolhida fica em destaque e o resto esmaece (dá para desligar).
- **313 estruturas têm texto de estudo em português**, com nome em latim (Terminologia Anatômica), e nos músculos origem, inserção, inervação e irrigação. As outras aparecem com o nome em inglês e a etiqueta "inglês".
- Botão **Ver no 2D** nas estruturas que também existem no atlas 2D.

### Nos dois modos

- **Como usar**, no topo, abre as instruções do modo atual.
- **Anterior** e **Próxima** percorrem a lista na ordem do índice. `Esc` limpa a seleção.
- O botão **2D | 3D** fica sempre no mesmo lugar. O endereço guarda modo e seleção: `?mode=3d#gluteus_medius.left`.

## Estrutura do código

```
anatomia-react/
├── index.html
├── public/models/          ← geometria 3D: um .bin por sistema + manifest.json
├── tools/                  ← scripts que geram os arquivos acima (rodam uma vez)
├── tests/
│   ├── unit/               ← integridade dos dados (Vitest)
│   └── e2e/                ← navegador de verdade (Puppeteer)
└── src/
    ├── main.jsx · App.jsx  ← estado compartilhado: modo, seleções, ajuda, som
    ├── components/         ← peças reutilizáveis: Header, IndexList, StructurePanel, Tabs, Tooltip...
    ├── features/
    │   ├── atlas2d/        ← Atlas2D (tela) e Viewer2D (SVG)
    │   └── atlas3d/        ← Atlas3D (tela), Viewer3D (React) e Toolbar3D
    ├── data/               ← textos e ligações (sem lógica)
    ├── lib/                ← código sem React: cena three.js, catálogo, SVG, som
    ├── hooks/              ← useCatalog
    └── styles/             ← um CSS por área
```

**Componentes** são peças de interface que várias telas usam (o painel é o mesmo no 2D e no 3D). **Features** reúnem tudo de uma capacidade do produto (o atlas 2D, o atlas 3D).

O painel funciona com um formato único, o *entry* (`data/entries.js`). Cada tipo de estrutura (2D, 3D com texto, 3D sem texto) é convertido para esse formato antes de chegar ao componente.

### Fluxo de uma seleção

1. O clique (no SVG, na cena ou na lista) chama `onSelect` em `Atlas2D` ou `Atlas3D`.
2. O `App` guarda a seleção. Os dois atlas ficam montados, então a câmera 3D e as camadas carregadas são mantidas ao trocar de modo.
3. `data/entries.js` monta o *entry* e o `StructurePanel` o mostra.

### O que fica fora do React

- **A cena 3D** (`lib/scene3d.js`) é uma classe que não conhece o React. O componente `Viewer3D` cria a cena, repassa as props por métodos (`setSelected`, `setShownSystems`...) e a destrói ao sair. Isso evita redesenhar a cena a cada renderização.
- **Os SVGs 2D** são injetados como texto (`dangerouslySetInnerHTML`), e as classes de destaque são aplicadas por `Viewer2D` a partir das props.

## Dados e ferramentas

| Arquivo | Para quê |
|---|---|
| `tools/prepare-svg.mjs` | Otimiza os SVGs do Anatomogram e prefixa os IDs. Gera `src/assets/svg/`. |
| `tools/extract-models.mjs` | Lê o BodyParts3D (via Human Atlas), agrupa por estrutura e lado, simplifica as malhas e grava `public/models/`. |
| `tools/curated-groups.mjs` | Regras que juntam peças (o deltoide vem em 3 partes) e corrigem sistemas errados na fonte. |
| `src/data/structures2d.js` | Textos das 89 estruturas do 2D. |
| `src/data/structures3dLeg.js`, `structures3dBody.js` | Textos do 3D: membro inferior e resto do corpo. |
| `src/data/links.js` | Liga estruturas do 2D (UBERON) às do 3D. |

Para refazer o modelo 3D (só se quiser mudar o recorte ou a simplificação):

```
node tools/extract-models.mjs <pasta com atlas.json e body-N.bin>
```

Os arquivos de origem estão em `public/models/` do repositório [ashemag/human-atlas](https://github.com/ashemag/human-atlas).

## Testes

```
npm run test        # 14 testes de integridade dos dados
npm run test:e2e    # 43 verificações no navegador (precisa de Chrome ou Edge)
npm run lint
```

Os testes de dados garantem, por exemplo, que todo texto 3D tem uma estrutura no modelo, que toda ligação 2D↔3D resolve e que os deslocamentos dos arquivos `.bin` são válidos. O `test:e2e` constrói o app, abre num navegador e usa a interface como uma pessoa usaria (passar o mouse, clicar, arrastar, trocar de modo).

## Decisões técnicas

- **Um arquivo por sistema, carregado sob demanda.** O modelo inteiro tem ~19,5 MB. A tela inicial só baixa esqueleto e músculos (~9 MB), e vasos, nervos e órgãos só quando você liga a camada.
- **Malhas simplificadas pela metade** (2,29 milhões de triângulos caem para 1,33 milhão) com o `meshoptimizer`. Os vértices duplicados nas costuras são unidos antes, senão o simplificador não consegue reduzir.
- **Textos reaproveitados.** Uma estrutura do 3D sem texto próprio mas ligada ao 2D mostra o texto do 2D. O texto é escrito uma vez só.
- **Lado esquerdo e direito na mesma estrutura.** "Músculo glúteo máximo" é uma estrutura com dois lados.
- **Three.js só carrega ao abrir o 3D** (`React.lazy`).
- **Pele translúcida e fora do clique.** Ela só conta no clique quando não há nada atrás dela.

## Limites

- A base **BodyParts3D é feita de partes**, não de órgãos inteiros: o pulmão aparece só como árvore brônquica, o fígado só como lobo caudado e ductos, e o coração em válvulas, cavidades e paredes. Também faltam músculos importantes, como o reto do abdome, o latíssimo do dorso e os da mastigação.
- A fonte classifica errado alguns itens (ventrículos do cérebro como "cardíacos", músculos como "esqueléticos"). `curated-groups.mjs` corrige os que encontrei, mas pode haver outros.
- O modelo é de um adulto do sexo masculino e não cobre toda a variação anatômica.
- **Os textos foram escritos com apoio de IA** e precisam ser conferidos em um livro-texto (Moore, Gray, Netter) antes de qualquer uso além do estudo. Conteúdo educativo, não substitui orientação de profissionais de saúde.
- 1.131 estruturas do 3D ainda não têm texto e aparecem em inglês.
- Não testei em placa de vídeo real: os testes rodam com renderização por software. Em notebooks com vídeo integrado, ligar todas as camadas ao mesmo tempo pode ficar pesado.
- Poses (sentado, em pé de outro jeito) não foram feitas: o modelo é rígido e exigiria um esqueleto articulado.

## Créditos

- **Ilustrações 2D:** pacote [`@ebi-gene-expression-group/anatomogram`](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram) (Expression Atlas, EMBL-EBI), licença [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0). Arte do corpo de Sjef, com textos de Kevin Redon, da [Wikimedia Commons](http://commons.wikimedia.org/wiki/File:Human_body_features.svg), domínio público ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Ontologia [UBERON](https://obophenotype.github.io/uberon/).
- **Modelo 3D:** [BodyParts3D 4.0](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html), © The Database Center for Life Science, licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Referência: Mitsuhashi et al. (2009), *BodyParts3D: 3D structure database for anatomical concepts*, [doi:10.1093/nar/gkn613](https://doi.org/10.1093/nar/gkn613).
- **Malhas empacotadas:** projeto [Human Atlas](https://github.com/ashemag/human-atlas) (licença MIT para o código). Aqui as malhas foram simplificadas de novo, agrupadas por estrutura e lado e divididas por sistema.
- **Renderização:** [three.js](https://threejs.org) (MIT).

Modificações nas ilustrações 2D: otimização com SVGO, prefixação dos IDs, remoção dos estilos inline e dos `<title>` em inglês, e estilização por CSS.
