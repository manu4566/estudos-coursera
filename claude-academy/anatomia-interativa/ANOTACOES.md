# Anotações

Registro das iterações: o que pedi, o que mudou e o que aprendi.

## Iteração 1

**O que pedi**
- Um explorador de anatomia interativo usando o pacote Anatomogram, com os SVGs do corpo masculino e do encéfalo embutidos no HTML.
- Visual sóbrio, de referência médica premium: títulos com serifa, texto em sans-serif, dados em monospace, cores quentes, sem brilhos, sem neon e sem emojis.
- Painéis de informação em abas, feedback sonoro com sensação física e conteúdo bom para aprender.

**O que foi feito**
- Build em Node (`build.js`) que otimiza os SVGs e gera um único `index.html`.
- 89 estruturas catalogadas, com resumo, função, aspectos clínicos e dados. As principais têm texto mais completo.
- Duas vistas (corpo e encéfalo), índice com busca e filtros por sistema, tooltip e painel em abas.
- Sons sintetizados na hora, sem arquivos de áudio.
- Testes no Chrome: todas as estruturas são clicáveis, abas e atalhos de teclado funcionam e o console fica limpo.

**Conceitos que apareceram (para estudar)**
- Como o SVG funciona dentro do HTML: `<g>`, `<path>`, `<use>`, `viewBox` e IDs.
- Por que `fill:none;stroke:none` deixa tudo invisível e como o CSS aplica o preenchimento padrão.
- IDs duplicados quando dois SVGs vão para o mesmo HTML, e a solução com prefixo.
- Delegação de eventos: um único listener na vista, em vez de um por estrutura.
- Variáveis CSS (`--c`) e `color-mix()` para derivar hover e seleção da cor do sistema.
- Web Audio API: osciladores, envelope de volume e ruído filtrado.
- Abas acessíveis com ARIA e navegação por teclado.

**O que aprendi**
-

## Iteração 2: modo 3D

**O que pedi**
- Detalhar mais os músculos (o 2D só tinha dois da perna) e usar os nomes corretos.
- Uma aba de navegação 3D ao lado da 2D, começando por uma parte do corpo, como protótipo.

**O que foi feito**
- Pesquisa do que existe pronto: BodyParts3D (base de dados), Z-Anatomy, Open3DModel e visualizadores de código aberto. Escolhi o Human Atlas, que já traz o BodyParts3D simplificado e é MIT.
- Descobri que o SVG 2D só tem uma forma genérica de "músculo esquelético". Músculos individuais não existem naquela arte, e por isso a troca para 3D.
- Botão **2D | 3D** no topo. O 3D mostra o membro inferior esquerdo com 51 estruturas (músculos e ossos), com nome em latim, origem, inserção, inervação, irrigação, ação e clínica.
- Recorte do modelo (de ~33 MB para 1,5 MB) e embutido em base64, para o arquivo continuar abrindo com duplo clique.
- Testes automatizados no navegador (Puppeteer, fora do projeto): troca de modo, hover, clique, arrastar sem selecionar, Esc, camadas, busca e volta ao 2D. 24 de 24 passaram.

**Conceitos que apareceram (para estudar)**
- O que é o three.js: cena, câmera, luzes, malhas (`Mesh` = geometria + material) e o renderizador WebGL.
- Malha 3D: vértices, normais e índices de triângulos, e como ficam em `ArrayBuffer` e `TypedArray`.
- Raycasting: como um clique na tela vira "qual objeto 3D foi atingido".
- Diferenciar clique de arrastar (distância entre o pressionar e o soltar).
- Empacotar dependências com esbuild (`bundle`, `iife`, `minify`).
- Licenças: MIT para código, CC BY 4.0 para dados (exige atribuição).
- Dados de terceiros têm erros de classificação: o pacote chama de "esqueléticos" alguns músculos da perna.

**O que aprendi**
-

**Próximos passos do 3D**
- Estender para o resto do corpo (tronco, membro superior, cabeça e órgãos), por regiões.
- Vista do corpo todo com camadas (pele, músculos, ossos, órgãos).
- Lado direito por espelhamento.
- Modo quiz ("clique no sartório").
- Poses: exigem esqueleto articulado (rigging). Deixar por último.
- Revisar os textos do 3D com um livro-texto.

## Ideias para as próximas iterações

- Quiz de fixação, com uma pergunta por estrutura.
- Vista feminina (`homo_sapiens.female.svg`).
- Zoom e arrastar na ilustração.
- Tema escuro.
- Mover o conteúdo de `data.js` para um arquivo JSON.
- Revisar os textos com um livro-texto de anatomia antes de qualquer uso além do estudo.
