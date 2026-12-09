// Atlas de Anatomia: lógica da interface.
// Depende de SISTEMAS e ESTRUTURAS (data.js) e de Som (audio.js).

(() => {
  "use strict";

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);

  const VISTAS = {
    corpo: { raiz: $("#vista-corpo"), prefixo: "corpo_", botao: $("#btn-corpo"), nome: "corpo" },
    encefalo: { raiz: $("#vista-encefalo"), prefixo: "encefalo_", botao: $("#btn-encefalo"), nome: "encéfalo" },
  };

  const ABAS = [
    { id: "resumo", nome: "Resumo" },
    { id: "funcao", nome: "Função" },
    { id: "clinica", nome: "Clínica" },
    { id: "dados", nome: "Dados" },
  ];

  const estado = {
    vista: "corpo",
    selecionada: null,
    hover: null,
    aba: "resumo",
    filtro: null,
    busca: "",
  };

  // instancias[chave][vista] = { alvos: [elementos que recebem classes], todos: [alvos + aliases <use>] }
  const instancias = {};
  const botoesLista = new Map();

  // Na vista do corpo, a cabeça mede poucos pixels. Estas regiões do cérebro
  // ficariam empilhadas sobre o encéfalo e impediriam clicar nele, então só
  // aparecem na vista do encéfalo.
  const SO_NO_ENCEFALO = new Set([
    "UBERON_0000956", // córtex cerebral
    "UBERON_0001870", // córtex frontal
    "UBERON_0001871", // lobo temporal
    "UBERON_0000451", // córtex pré-frontal
    "UBERON_0002421", // hipocampo
    "UBERON_0001876", // amígdala
  ]);

  // Na vista do encéfalo todas as regiões são do sistema nervoso. Para
  // distingui-las, cada uma recebe um tom quente próprio.
  const PALETA_ENCEFALO = [
    "#7b5a46", "#a56a3c", "#c08b52", "#8c3f2f", "#a88468",
    "#5f4535", "#c4986f", "#93694a", "#b0573a",
  ];

  function corDaEstrutura(chave, nomeVista) {
    const dados = ESTRUTURAS[chave];
    if (nomeVista === "encefalo" && dados.sis === "nervoso") {
      const indice = Object.keys(ESTRUTURAS).indexOf(chave);
      return PALETA_ENCEFALO[indice % PALETA_ENCEFALO.length];
    }
    return SISTEMAS[dados.sis].cor;
  }

  const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ------------------------------------------------------------------
     1. Preparar os SVGs
  ------------------------------------------------------------------- */

  // Os SVGs originais vêm com fill:none;stroke:none em tudo (e, em algumas
  // versões, visibility:hidden), o que deixa as estruturas invisíveis.
  // Removemos esses estilos inline para que o CSS aplique o preenchimento
  // e o contorno padrão antes de qualquer outro estado (hover, seleção).
  function limparEstilos(no) {
    for (const n of [no, ...no.querySelectorAll("*")]) {
      n.removeAttribute("fill");
      n.removeAttribute("stroke");
      n.removeAttribute("style");
      n.removeAttribute("visibility");
    }
  }

  function esconder(el) {
    el.setAttribute("display", "none");
  }

  function destinoDoUse(el, prefixo) {
    const ref = el.getAttribute("xlink:href") || el.getAttribute("href") || "";
    return ref.replace("#", "").replace(prefixo, "");
  }

  function registrar(nomeVista) {
    const { raiz, prefixo } = VISTAS[nomeVista];
    const svg = $("svg", raiz);
    svg.removeAttribute("visibility");

    const contorno = svg.querySelector(`[id="${prefixo}LAYER_OUTLINE"]`);
    const camada = svg.querySelector(`[id="${prefixo}LAYER_EFO"]`);
    if (contorno) limparEstilos(contorno);
    if (!camada) return;
    camada.removeAttribute("visibility");
    camada.removeAttribute("style");

    // Primeiro os elementos principais; depois os aliases (<use>).
    const filhos = [...camada.children];
    const principais = filhos.filter((el) => el.localName !== "use");
    const aliases = filhos.filter((el) => el.localName === "use");

    for (const el of principais) {
      const chave = el.id.slice(prefixo.length);
      if (!chave.startsWith("UBERON_")) {
        esconder(el); // células (CL_...) não fazem parte do atlas
        continue;
      }
      const dados = ESTRUTURAS[chave];
      if (!dados) {
        console.warn("Estrutura sem conteúdo em data.js:", chave);
        esconder(el);
        continue;
      }
      if (nomeVista === "corpo" && SO_NO_ENCEFALO.has(chave)) {
        esconder(el);
        continue;
      }
      limparEstilos(el);
      el.classList.add("est");
      el.style.setProperty("--c", corDaEstrutura(chave, nomeVista));
      el.__chave = chave;
      registrarInstancia(chave, nomeVista, el, true);
    }

    for (const el of aliases) {
      const chave = destinoDoUse(el, prefixo);
      if (
        !chave.startsWith("UBERON_") ||
        !ESTRUTURAS[chave] ||
        (nomeVista === "corpo" && SO_NO_ENCEFALO.has(chave))
      ) {
        esconder(el);
        continue;
      }
      el.removeAttribute("style");
      el.classList.add("est-alias");
      el.__chave = chave;
      registrarInstancia(chave, nomeVista, el, false);
    }
  }

  function registrarInstancia(chave, nomeVista, el, principal) {
    const porVista = (instancias[chave] ||= {});
    const lista = (porVista[nomeVista] ||= { alvos: [], todos: [] });
    if (principal) lista.alvos.push(el);
    lista.todos.push(el);
  }

  // Estruturas grandes ficam por baixo e as pequenas por cima, para que
  // um órgão pequeno dentro de outro maior continue clicável.
  function ordenarPorArea() {
    for (const { raiz, prefixo } of Object.values(VISTAS)) {
      const camada = $(`[id="${prefixo}LAYER_EFO"]`, raiz);
      if (!camada) continue;
      const medidos = [...camada.children].map((el) => {
        const r = el.getBoundingClientRect();
        return { el, area: r.width * r.height };
      });
      medidos.sort((a, b) => b.area - a.area);
      for (const { el } of medidos) camada.appendChild(el);
    }
  }

  /* ------------------------------------------------------------------
     2. Estados visuais
  ------------------------------------------------------------------- */

  function marcar(chave, classe, ligado) {
    const porVista = instancias[chave];
    if (!porVista) return;
    for (const v of Object.values(porVista)) {
      for (const el of v.alvos) el.classList.toggle(classe, ligado);
    }
  }

  function definirHover(chave) {
    if (estado.hover === chave) return;
    if (estado.hover) marcar(estado.hover, "em-hover", false);
    estado.hover = chave;
    if (chave) marcar(chave, "em-hover", true);
    for (const [k, botao] of botoesLista) botao.classList.toggle("destaque", k === chave);
  }

  function aplicarFiltro() {
    for (const chave of Object.keys(instancias)) {
      const fora = Boolean(estado.filtro) && ESTRUTURAS[chave].sis !== estado.filtro;
      marcar(chave, "fora-do-filtro", fora);
    }
  }

  function atualizarMarcadorDeSelecao() {
    for (const { raiz } of Object.values(VISTAS)) {
      raiz.classList.toggle("com-selecao", Boolean(estado.selecionada));
    }
  }

  function mostrarVista(nome, comSom) {
    if (!VISTAS[nome]) return;
    const mudou = estado.vista !== nome;
    estado.vista = nome;
    for (const [n, v] of Object.entries(VISTAS)) {
      v.raiz.hidden = n !== nome;
      v.botao.setAttribute("aria-pressed", String(n === nome));
    }
    esconderTooltip();
    definirHover(null);
    if (mudou) montarLista();
    if (mudou && comSom) Som.vista();
  }

  /* ------------------------------------------------------------------
     3. Seleção
  ------------------------------------------------------------------- */

  function selecionar(chave, origem) {
    const dados = ESTRUTURAS[chave];
    if (!dados || !instancias[chave]) return;

    if (estado.selecionada) marcar(estado.selecionada, "selecionada", false);
    estado.selecionada = chave;
    marcar(chave, "selecionada", true);
    atualizarMarcadorDeSelecao();

    // Escolhida pela lista: abre a vista em que a estrutura aparece melhor.
    if (origem === "lista") {
      const porVista = instancias[chave];
      if (porVista[dados.vista] && estado.vista !== dados.vista) {
        mostrarVista(dados.vista, false);
      } else if (!porVista[estado.vista]) {
        mostrarVista(Object.keys(porVista)[0], false);
      }
    }

    renderPainel();
    atualizarItemAtual();
    $("#status").textContent = `Selecionado: ${dados.pt}. ${SISTEMAS[dados.sis].nome}.`;
    escreverHash();
    Som.selecionar();
  }

  function limparSelecao() {
    if (!estado.selecionada) return;
    marcar(estado.selecionada, "selecionada", false);
    estado.selecionada = null;
    atualizarMarcadorDeSelecao();
    renderPainel();
    atualizarItemAtual();
    $("#status").textContent = "Seleção removida.";
    escreverHash();
    Som.limpar();
  }

  function escreverHash() {
    try {
      const alvo = estado.selecionada ? `#${estado.selecionada}` : location.pathname + location.search;
      history.replaceState(null, "", alvo);
    } catch (e) {
      /* alguns navegadores bloqueiam em file:// */
    }
  }

  function atualizarItemAtual() {
    for (const [chave, botao] of botoesLista) {
      if (chave === estado.selecionada) botao.setAttribute("aria-current", "true");
      else botao.removeAttribute("aria-current");
    }
    const atual = botoesLista.get(estado.selecionada);
    if (atual) atual.scrollIntoView({ block: "nearest" });
  }

  /* ------------------------------------------------------------------
     4. Interação com a ilustração
  ------------------------------------------------------------------- */

  const tooltip = $("#tooltip");
  const palco = $(".palco");

  function chaveDoAlvo(alvo) {
    for (let n = alvo; n && n.nodeType === 1; n = n.parentNode) {
      if (n.__chave) return n.__chave;
    }
    return null;
  }

  function mostrarTooltip(chave, evento) {
    const dados = ESTRUTURAS[chave];
    $("#tooltip-nome").textContent = dados.pt;
    $("#tooltip-sistema").textContent = SISTEMAS[dados.sis].nome;
    tooltip.hidden = false;

    const caixa = palco.getBoundingClientRect();
    const largura = tooltip.offsetWidth;
    const altura = tooltip.offsetHeight;
    let x = evento.clientX - caixa.left + 16;
    let y = evento.clientY - caixa.top + 18;
    if (x + largura > caixa.width - 8) x = evento.clientX - caixa.left - largura - 16;
    if (y + altura > caixa.height - 8) y = evento.clientY - caixa.top - altura - 12;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function esconderTooltip() {
    tooltip.hidden = true;
  }

  function ligarEventosDaVista(v) {
    v.raiz.addEventListener("pointermove", (evento) => {
      const chave = chaveDoAlvo(evento.target);
      if (chave && estado.hover !== chave) Som.hover();
      definirHover(chave);
      if (chave) mostrarTooltip(chave, evento);
      else esconderTooltip();
    });

    v.raiz.addEventListener("pointerleave", () => {
      definirHover(null);
      esconderTooltip();
    });

    v.raiz.addEventListener("click", (evento) => {
      const chave = chaveDoAlvo(evento.target);
      if (chave) selecionar(chave, "ilustracao");
      else limparSelecao();
    });
  }

  /* ------------------------------------------------------------------
     5. Índice: busca, filtros e lista
  ------------------------------------------------------------------- */

  function montarFiltros() {
    const caixa = $("#filtros");
    caixa.replaceChildren();
    for (const [chave, sistema] of Object.entries(SISTEMAS)) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.dataset.sistema = chave;
      chip.setAttribute("aria-pressed", "false");

      const ponto = document.createElement("span");
      ponto.className = "chip-ponto";
      ponto.style.setProperty("--c", sistema.cor);
      chip.append(
        ponto,
        document.createTextNode(sistema.nome.replace(/^Sistema /, "").toLowerCase())
      );

      chip.addEventListener("click", () => {
        estado.filtro = estado.filtro === chave ? null : chave;
        for (const c of caixa.children) {
          c.setAttribute("aria-pressed", String(c.dataset.sistema === estado.filtro));
        }
        aplicarFiltro();
        montarLista();
        Som.filtro();
      });
      caixa.append(chip);
    }
  }

  function montarLista() {
    const lista = $("#lista");
    const focoAnterior = document.activeElement?.closest?.(".item")?.dataset.chave;
    lista.replaceChildren();
    botoesLista.clear();

    const termo = normalizar(estado.busca.trim());
    const grupos = {};
    for (const e of Object.values(ESTRUTURAS)) {
      if (!instancias[e.id]) continue;
      if (estado.filtro && e.sis !== estado.filtro) continue;
      if (termo) {
        const alvo = normalizar(`${e.pt} ${e.en} ${SISTEMAS[e.sis].nome}`);
        if (!alvo.includes(termo)) continue;
      }
      (grupos[e.sis] ||= []).push(e);
    }

    let total = 0;
    for (const [chaveSis, sistema] of Object.entries(SISTEMAS)) {
      const itens = grupos[chaveSis];
      if (!itens) continue;
      itens.sort((a, b) => a.pt.localeCompare(b.pt, "pt"));

      const titulo = document.createElement("div");
      titulo.className = "grupo-titulo";
      const ponto = document.createElement("span");
      ponto.className = "chip-ponto";
      ponto.style.setProperty("--c", sistema.cor);
      titulo.append(ponto, document.createTextNode(sistema.nome));
      lista.append(titulo);

      for (const e of itens) {
        total++;
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "item";
        botao.dataset.chave = e.id;

        const nome = document.createElement("span");
        nome.textContent = e.pt;
        botao.append(nome);

        // Indica quando a estrutura só aparece na outra vista.
        const naVistaAtual = Boolean(instancias[e.id][estado.vista]);
        if (!naVistaAtual) {
          const outra = Object.keys(instancias[e.id])[0];
          const marca = document.createElement("span");
          marca.className = "item-vista";
          marca.textContent = VISTAS[outra].nome;
          botao.append(marca);
        }

        botao.addEventListener("click", () => selecionar(e.id, "lista"));
        botao.addEventListener("pointerenter", () => definirHover(e.id));
        botao.addEventListener("pointerleave", () => definirHover(null));
        botao.addEventListener("focus", () => definirHover(e.id));
        botao.addEventListener("blur", () => definirHover(null));

        if (e.id === estado.selecionada) botao.setAttribute("aria-current", "true");
        botoesLista.set(e.id, botao);
        lista.append(botao);
      }
    }

    if (!total) {
      const vazio = document.createElement("p");
      vazio.className = "vazio-lista";
      vazio.textContent = "Nenhuma estrutura encontrada.";
      lista.append(vazio);
    }

    if (focoAnterior && botoesLista.has(focoAnterior)) botoesLista.get(focoAnterior).focus();
  }

  /* ------------------------------------------------------------------
     6. Painel de informações (abas)
  ------------------------------------------------------------------- */

  function el(tag, classe, texto) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto !== undefined) n.textContent = texto;
    return n;
  }

  function listaDeTexto(itens) {
    const ul = el("ul", "lista-texto");
    for (const t of itens) ul.append(el("li", null, t));
    return ul;
  }

  function formatarUberon(id) {
    return id.replace("UBERON_", "UBERON:");
  }

  function painelVazio() {
    const caixa = el("div", "painel-vazio");
    caixa.append(
      el("p", "marca-rotulo", "Como usar"),
      el("h2", null, "Escolha uma estrutura para começar"),
      el(
        "p",
        null,
        "Cada região colorida da ilustração é uma estrutura anatômica real, identificada por um código da ontologia UBERON. Selecione uma para estudar sua função, os aspectos clínicos e dados de referência."
      )
    );

    const passos = el("ol", "passos");
    [
      "Passe o mouse sobre a ilustração para identificar as estruturas.",
      "Clique para abrir o painel, com abas de resumo, função, clínica e dados.",
      "Use o índice, a busca e os filtros por sistema. Eles funcionam com o teclado.",
      "Troque para a vista do encéfalo para ver as regiões do cérebro em detalhe.",
    ].forEach((texto, i) => {
      const li = document.createElement("li");
      li.append(el("span", "num mono", String(i + 1).padStart(2, "0")), el("span", null, texto));
      passos.append(li);
    });
    caixa.append(passos);

    const total = Object.keys(instancias).length;
    const resumo = el("p", "dica", `${total} estruturas catalogadas`);
    resumo.style.position = "static";
    resumo.style.marginTop = "1.25rem";
    caixa.append(resumo);
    return caixa;
  }

  function conteudoDaAba(id, e) {
    const corpo = document.createDocumentFragment();

    if (id === "resumo") {
      corpo.append(el("p", "resumo", e.resumo));
      if (e.termos?.length) {
        const termos = el("div", "termos");
        for (const t of e.termos) termos.append(el("span", "termo", t));
        corpo.append(termos);
      }
      if (e.abrirVista) {
        const botao = el("button", "acao-vista", `Abrir a vista do ${VISTAS[e.abrirVista].nome}`);
        botao.type = "button";
        botao.addEventListener("click", () => mostrarVista(e.abrirVista, true));
        corpo.append(botao);
      }
    }

    if (id === "funcao") {
      corpo.append(el("p", "titulo-secao", "Como funciona"));
      corpo.append(e.funcao?.length ? listaDeTexto(e.funcao) : el("p", null, "Sem informações adicionais."));
    }

    if (id === "clinica") {
      corpo.append(el("p", "titulo-secao", "Aspectos clínicos"));
      corpo.append(e.clinica?.length ? listaDeTexto(e.clinica) : el("p", null, "Sem informações adicionais."));
      corpo.append(el("p", "aviso-clinico", "Conteúdo educativo. Não substitui a avaliação de um profissional de saúde."));
    }

    if (id === "dados") {
      corpo.append(el("p", "titulo-secao", "Dados de referência"));
      const tabela = el("table", "tabela-dados");
      const linhas = [
        ...(e.dados || []),
        ["Sistema", SISTEMAS[e.sis].nome],
        ["Nome em inglês", e.en],
        ["Identificador", formatarUberon(e.id)],
      ];
      for (const [rotulo, valor] of linhas) {
        const tr = document.createElement("tr");
        tr.append(el("th", null, rotulo), el("td", null, valor));
        tabela.append(tr);
      }
      corpo.append(tabela);
    }
    return corpo;
  }

  function selecionarAba(id, comSom) {
    const indice = ABAS.findIndex((a) => a.id === id);
    if (indice < 0) return;
    const mudou = estado.aba !== id;
    estado.aba = id;
    ABAS.forEach((a, i) => {
      const aba = $(`#aba-${a.id}`);
      const conteudo = $(`#conteudo-${a.id}`);
      if (!aba || !conteudo) return;
      const ativa = a.id === id;
      aba.setAttribute("aria-selected", String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      conteudo.hidden = !ativa;
    });
    if (mudou && comSom) Som.aba(indice);
  }

  function renderPainel() {
    const painel = $("#painel");
    painel.replaceChildren();

    if (!estado.selecionada) {
      painel.append(painelVazio());
      return;
    }

    const e = ESTRUTURAS[estado.selecionada];
    const sistema = SISTEMAS[e.sis];

    const cabeca = el("div", "painel-cabeca");
    const tag = el("span", "sistema-tag");
    const ponto = el("span", "chip-ponto");
    ponto.style.setProperty("--c", sistema.cor);
    tag.append(ponto, document.createTextNode(sistema.nome));
    cabeca.append(tag, el("h2", null, e.pt), el("p", "nome-en", e.en));
    painel.append(cabeca);

    const lista = el("div", "abas");
    lista.setAttribute("role", "tablist");
    lista.setAttribute("aria-label", `Informações sobre ${e.pt}`);
    for (const a of ABAS) {
      const botao = el("button", "aba", a.nome);
      botao.type = "button";
      botao.id = `aba-${a.id}`;
      botao.setAttribute("role", "tab");
      botao.setAttribute("aria-controls", `conteudo-${a.id}`);
      botao.addEventListener("click", () => selecionarAba(a.id, true));
      lista.append(botao);
    }
    lista.addEventListener("keydown", (evento) => {
      const atual = ABAS.findIndex((a) => a.id === estado.aba);
      let proxima = null;
      if (evento.key === "ArrowRight") proxima = (atual + 1) % ABAS.length;
      if (evento.key === "ArrowLeft") proxima = (atual - 1 + ABAS.length) % ABAS.length;
      if (evento.key === "Home") proxima = 0;
      if (evento.key === "End") proxima = ABAS.length - 1;
      if (proxima === null) return;
      evento.preventDefault();
      selecionarAba(ABAS[proxima].id, true);
      $(`#aba-${ABAS[proxima].id}`).focus();
    });
    painel.append(lista);

    for (const a of ABAS) {
      const conteudo = el("div", "conteudo-aba");
      conteudo.id = `conteudo-${a.id}`;
      conteudo.setAttribute("role", "tabpanel");
      conteudo.setAttribute("aria-labelledby", `aba-${a.id}`);
      conteudo.tabIndex = 0;
      conteudo.append(conteudoDaAba(a.id, e));
      painel.append(conteudo);
    }
    selecionarAba(estado.aba, false);
  }

  /* ------------------------------------------------------------------
     7. Controles do topo
  ------------------------------------------------------------------- */

  function ligarControles() {
    VISTAS.corpo.botao.addEventListener("click", () => mostrarVista("corpo", true));
    VISTAS.encefalo.botao.addEventListener("click", () => mostrarVista("encefalo", true));

    const botaoSom = $("#btn-som");
    const rotuloSom = $("#som-estado");
    const atualizarSom = () => {
      const ligado = Som.ligado();
      botaoSom.setAttribute("aria-pressed", String(ligado));
      rotuloSom.textContent = ligado ? "ligado" : "desligado";
    };
    atualizarSom();
    botaoSom.addEventListener("click", () => {
      Som.alternar();
      atualizarSom();
    });

    $("#busca").addEventListener("input", (evento) => {
      estado.busca = evento.target.value;
      montarLista();
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && estado.selecionada) limparSelecao();
    });
  }

  /* ------------------------------------------------------------------
     8. Início
  ------------------------------------------------------------------- */

  function iniciar() {
    registrar("corpo");
    registrar("encefalo");
    ordenarPorArea(); // precisa das duas vistas visíveis para medir

    ligarEventosDaVista(VISTAS.corpo);
    ligarEventosDaVista(VISTAS.encefalo);
    ligarControles();
    montarFiltros();

    // Estado inicial a partir do endereço: #UBERON_... e ?aba=... &vista=...
    const params = new URLSearchParams(location.search);
    const abaInicial = params.get("aba");
    if (ABAS.some((a) => a.id === abaInicial)) estado.aba = abaInicial;
    const vistaInicial = params.get("vista");

    mostrarVista(VISTAS[vistaInicial] ? vistaInicial : "corpo", false);
    montarLista();
    renderPainel();

    const chaveInicial = location.hash.slice(1);
    if (ESTRUTURAS[chaveInicial] && instancias[chaveInicial]) {
      const dados = ESTRUTURAS[chaveInicial];
      if (!VISTAS[vistaInicial] && instancias[chaveInicial][dados.vista]) mostrarVista(dados.vista, false);
      selecionarSemSom(chaveInicial);
    }
  }

  // Seleção vinda do endereço: sem som, já que o navegador bloqueia áudio
  // antes de um gesto do usuário.
  function selecionarSemSom(chave) {
    const dados = ESTRUTURAS[chave];
    estado.selecionada = chave;
    marcar(chave, "selecionada", true);
    atualizarMarcadorDeSelecao();
    renderPainel();
    atualizarItemAtual();
    $("#status").textContent = `Selecionado: ${dados.pt}. ${SISTEMAS[dados.sis].nome}.`;
  }

  iniciar();
})();
