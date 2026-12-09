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

## Ideias para as próximas iterações

- Quiz de fixação, com uma pergunta por estrutura.
- Vista feminina (`homo_sapiens.female.svg`).
- Zoom e arrastar na ilustração.
- Tema escuro.
- Mover o conteúdo de `data.js` para um arquivo JSON.
- Revisar os textos com um livro-texto de anatomia antes de qualquer uso além do estudo.
