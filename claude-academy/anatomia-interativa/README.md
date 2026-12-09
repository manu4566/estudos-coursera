# Explorador de anatomia interativo

Atlas interativo de anatomia humana, feito como teste no Claude Academy.
O código foi gerado com o Claude Code e refinado por mim em iterações.

Clique nas estruturas do corpo ou do encéfalo para estudar função, aspectos clínicos e dados de referência.

## Como usar

O `index.html` já está pronto: abra no navegador (duplo clique ou Live Server).

- Passe o mouse sobre a ilustração para identificar as estruturas.
- Clique para abrir o painel, com abas de **Resumo**, **Função**, **Clínica** e **Dados**.
- Use o índice, a busca (ignora acentos) e os filtros por sistema.
- Alterne entre a vista do **corpo** e a do **encéfalo**.
- `Esc` limpa a seleção. O botão **Som** liga e desliga o feedback sonoro.
- O endereço guarda a seleção: `index.html#UBERON_0000948` abre direto no coração.

## Como refazer o `index.html`

O `index.html` é gerado a partir da pasta `src/`. Depois de editar algum arquivo de lá:

```
npm install
npm run build
```

## Estrutura

```
anatomia-interativa/
├── index.html        ← resultado final, com os SVGs embutidos
├── build.js          ← otimiza os SVGs e junta tudo em um arquivo
├── svgo.config.js    ← configuração da otimização (cleanupIds desligado)
├── package.json
└── src/
    ├── template.html ← estrutura da página
    ├── styles.css    ← identidade visual
    ├── data.js       ← conteúdo de cada estrutura (em português)
    ├── app.js        ← interação, painel em abas, busca e filtros
    └── audio.js      ← sons sintetizados com a Web Audio API
```

## Decisões técnicas

- **SVGs embutidos no HTML**, sem `fetch`. O arquivo funciona aberto direto do disco.
- **IDs UBERON preservados.** São eles que ligam cada região da ilustração ao conteúdo. Por isso o SVGO roda com `cleanupIds: false`, e o build falha se algum ID se perder.
- **IDs com prefixo.** Os dois SVGs vão para a mesma página e compartilham IDs (por exemplo `UBERON_0000956`). O build adiciona `corpo_` e `encefalo_`, inclusive nas referências dos `<use>`, para não haver conflito.
- **Estruturas invisíveis por padrão.** Os SVGs originais vêm com `fill:none;stroke:none` em tudo. O JavaScript remove esses estilos, e o CSS aplica o preenchimento e o contorno padrão antes de qualquer outro estado (hover, seleção).
- **Ordem de empilhamento por área.** Estruturas grandes ficam por baixo e as pequenas por cima, para um órgão pequeno dentro de outro continuar clicável.
- **Cabeça no corpo.** Na vista do corpo, as regiões do cérebro têm poucos pixels. Só o encéfalo inteiro aparece ali, e os detalhes ficam na vista do encéfalo.
- **Som sintetizado.** Nenhum arquivo de áudio: uma batida grave que cai de frequência somada a um estalo de ruído filtrado dão peso ao clique. O áudio só começa depois do primeiro gesto do usuário.
- **Acessibilidade.** O índice é totalmente navegável pelo teclado e as abas seguem o padrão ARIA (setas, `Home` e `End`). Há foco visível, contraste de texto adequado, `prefers-reduced-motion` e um aviso de leitor de tela a cada seleção.

## Limites

- Conteúdo **educativo**, escrito com apoio de IA e com valores aproximados de referência para adultos. Não substitui livros-texto nem orientação médica.
- A ilustração do corpo é masculina. O pacote também traz `homo_sapiens.female.svg`, que pode entrar numa próxima iteração.

## Créditos

As ilustrações anatômicas (`homo_sapiens.male.svg` e `homo_sapiens.brain.svg`) vêm do pacote
[`@ebi-gene-expression-group/anatomogram`](https://www.npmjs.com/package/@ebi-gene-expression-group/anatomogram),
mantido pelo grupo Expression Atlas do EMBL-EBI
([repositório](https://github.com/gxa/anatomogram)).

- O pacote é distribuído sob a licença [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).
- A arte do corpo é de Sjef, com textos de Kevin (tsaitgaist) Redon, a partir de
  [Human body features](http://commons.wikimedia.org/wiki/File:Human_body_features.svg),
  da Wikimedia Commons, em domínio público ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).
- As ontologias de referência são a [UBERON](https://obophenotype.github.io/uberon/) (anatomia).

Modificações feitas aqui: otimização com SVGO, prefixação dos IDs, remoção dos estilos inline e
dos `<title>` em inglês, e estilização por CSS.
