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
- O botão **Como usar**, no topo, abre as instruções do modo em que você está (2D ou 3D).
- Em cada painel, **Anterior** e **Próxima** percorrem as estruturas na ordem do índice, respeitando busca e filtros.
- O botão **2D | 3D** fica sempre no mesmo lugar. O espaço à esquerda dele troca: Corpo/Encéfalo no 2D e as regiões (Tudo, Quadril, Coxa, Perna, Pé) no 3D.

## Modo 3D (protótipo)

O botão **2D | 3D** no topo troca para um modelo tridimensional do **membro inferior esquerdo**: quadril, coxa, perna e pé.

- 51 estruturas, entre músculos e ossos, cada uma com nome em português, nome em latim (Terminologia Anatômica) e em inglês.
- Arraste para girar, use a roda para aproximar e o botão direito para mover. Os botões **Frente, Costas, Lateral e Medial** reposicionam a câmera.
- Passe o mouse para identificar e clique para abrir o painel (**Resumo, Função, Clínica e Dados**). Nos músculos, os dados trazem origem, inserção, inervação e irrigação.
- Escolher uma estrutura no índice leva a câmera até ela. O resto fica esmaecido (dá para desligar em **Esmaecer o resto**).
- Dá para ocultar **Músculos** ou **Ossos** separadamente.
- A busca ignora acentos e entende grupos: "quadríceps", "isquiotibiais", "panturrilha", "pata de ganso".
- O endereço guarda o modo e a seleção: `index.html?mode=3d#gluteus_medius`.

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
├── build.js          ← otimiza os SVGs, empacota o three.js e junta tudo em um arquivo
├── tools/
│   └── extract-3d.js ← recorta o membro inferior do pacote Human Atlas
├── svgo.config.js    ← configuração da otimização (cleanupIds desligado)
├── package.json
└── src/
    ├── template.html ← estrutura da página
    ├── styles.css    ← identidade visual
    ├── data.js       ← conteúdo de cada estrutura 2D (em português)
    ├── app.js        ← interação, painel em abas, busca e filtros
    ├── audio.js      ← sons sintetizados com a Web Audio API
    ├── data3d.js     ← conteúdo das 51 estruturas do modo 3D
    ├── viewer3d.js   ← cena three.js: malhas, câmera, realce e seleção por clique
    ├── app3d.js      ← modo 3D: índice, painel em abas e troca 2D/3D
    └── model/        ← geometria recortada (leg.bin e leg.json)
```

## Decisões técnicas

- **SVGs embutidos no HTML**, sem `fetch`. O arquivo funciona aberto direto do disco.
- **IDs UBERON preservados.** São eles que ligam cada região da ilustração ao conteúdo. Por isso o SVGO roda com `cleanupIds: false`, e o build falha se algum ID se perder.
- **IDs com prefixo.** Os dois SVGs vão para a mesma página e compartilham IDs (por exemplo `UBERON_0000956`). O build adiciona `body_` e `brain_`, inclusive nas referências dos `<use>`, para não haver conflito.
- **Estruturas invisíveis por padrão.** Os SVGs originais vêm com `fill:none;stroke:none` em tudo. O JavaScript remove esses estilos, e o CSS aplica o preenchimento e o contorno padrão antes de qualquer outro estado (hover, seleção).
- **Ordem de empilhamento por área.** Estruturas grandes ficam por baixo e as pequenas por cima, para um órgão pequeno dentro de outro continuar clicável.
- **Cabeça no corpo.** Na vista do corpo, as regiões do cérebro têm poucos pixels. Só o encéfalo inteiro aparece ali, e os detalhes ficam na vista do encéfalo.
- **Som sintetizado.** Nenhum arquivo de áudio: uma batida grave que cai de frequência somada a um estalo de ruído filtrado dão peso ao clique. O áudio só começa depois do primeiro gesto do usuário.
- **Acessibilidade.** O índice é totalmente navegável pelo teclado e as abas seguem o padrão ARIA (setas, `Home` e `End`). Há foco visível, contraste de texto adequado, `prefers-reduced-motion` e um aviso de leitor de tela a cada seleção.

### Decisões do modo 3D

- **Modelo embutido em base64.** Mantém a regra de funcionar com duplo clique, sem servidor e sem `fetch`. O custo é um `index.html` de ~3,3 MB.
- **three.js empacotado com esbuild** durante o `npm run build` e colocado inline no HTML.
- **Só um recorte do corpo.** O pacote original tem 2.234 peças e ~33 MB. Para o protótipo ficaram 93 malhas (1,5 MB), agrupadas em 51 estruturas.
- **Dado classificado de forma estranha na fonte.** Os músculos tibial anterior, tibial posterior e fibulares vêm como "esqueléticos" no pacote, então o `extract-3d.js` agrupa por nome e não só pelo sistema.
- **Lado esquerdo.** No modelo, "left" é o lado esquerdo do paciente. A câmera inicial olha de frente e um pouco de lado.

### Como refazer a geometria 3D

O `src/model/` já está no repositório. Só é preciso refazer se quiser mudar o recorte:

```
node tools/extract-3d.js <pasta com atlas.json e body-N.bin> src/model
npm run build
```

Os arquivos de origem estão em `public/models/` do repositório [ashemag/human-atlas](https://github.com/ashemag/human-atlas).

## Limites

- Conteúdo **educativo**, escrito com apoio de IA e com valores aproximados de referência para adultos. Não substitui livros-texto nem orientação médica.
- O 3D cobre só o membro inferior esquerdo, e o modelo-base (BodyParts3D) é de um adulto do sexo masculino. As estruturas não representam toda a variação anatômica.
- O texto do modo 3D foi escrito com apoio de IA e deve ser conferido em um livro-texto (Moore, Gray, Netter) antes de qualquer uso além do estudo.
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

### Modelo 3D

- A geometria é do [BodyParts3D 4.0](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html),
  © The Database Center for Life Science, licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Referência: Mitsuhashi et al. (2009), *BodyParts3D: 3D structure database for anatomical concepts*,
  [doi:10.1093/nar/gkn613](https://doi.org/10.1093/nar/gkn613).
- As malhas simplificadas vêm do projeto [Human Atlas](https://github.com/ashemag/human-atlas) (licença MIT para o código).
  O recorte do membro inferior foi feito aqui, sem alterar a forma das peças.
- A renderização usa o [three.js](https://threejs.org) (licença MIT).

Modificações feitas nas ilustrações 2D: otimização com SVGO, prefixação dos IDs, remoção dos estilos inline e
dos `<title>` em inglês, e estilização por CSS.
