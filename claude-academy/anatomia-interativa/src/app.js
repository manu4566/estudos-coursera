// Anatomy Atlas: interface logic.
// Depends on SYSTEMS and STRUCTURES (data.js) and on Sound (audio.js).

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);

  // "label" is shown to users, so it stays in Portuguese.
  const VIEWS = {
    body: { root: $("#view-body"), prefix: "body_", button: $("#btn-body"), label: "corpo" },
    brain: { root: $("#view-brain"), prefix: "brain_", button: $("#btn-brain"), label: "encéfalo" },
  };

  const TABS = [
    { id: "summary", label: "Resumo" },
    { id: "howItWorks", label: "Função" },
    { id: "clinical", label: "Clínica" },
    { id: "data", label: "Dados" },
  ];

  const state = {
    view: "body",
    selected: null,
    hover: null,
    tab: "summary",
    filter: null,
    search: "",
  };

  // instances[key][view] = { targets: [elements that receive classes], all: [targets + <use> aliases] }
  const instances = {};
  const listButtons = new Map();

  // In the body view the head is only a few pixels tall. These brain regions
  // would be stacked on top of the brain and prevent clicking it, so they only
  // appear in the brain view.
  const BRAIN_VIEW_ONLY = new Set([
    "UBERON_0000956", // cerebral cortex
    "UBERON_0001870", // frontal cortex
    "UBERON_0001871", // temporal lobe
    "UBERON_0000451", // prefrontal cortex
    "UBERON_0002421", // hippocampus
    "UBERON_0001876", // amygdala
  ]);

  // In the brain view every region belongs to the nervous system. To tell
  // them apart, each one gets its own warm tone.
  const BRAIN_PALETTE = [
    "#7b5a46", "#a56a3c", "#c08b52", "#8c3f2f", "#a88468",
    "#5f4535", "#c4986f", "#93694a", "#b0573a",
  ];

  function structureColor(key, viewName) {
    const structure = STRUCTURES[key];
    if (viewName === "brain" && structure.system === "nervous") {
      const index = Object.keys(STRUCTURES).indexOf(key);
      return BRAIN_PALETTE[index % BRAIN_PALETTE.length];
    }
    return SYSTEMS[structure.system].color;
  }

  const normalize = (text) =>
    text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ------------------------------------------------------------------
     1. Prepare the SVGs
  ------------------------------------------------------------------- */

  // The original SVGs come with fill:none;stroke:none on everything (and, in
  // some versions, visibility:hidden), which makes the structures invisible.
  // We remove those inline styles so the CSS applies the default fill and
  // outline before any other state (hover, selection).
  function clearStyles(node) {
    for (const n of [node, ...node.querySelectorAll("*")]) {
      n.removeAttribute("fill");
      n.removeAttribute("stroke");
      n.removeAttribute("style");
      n.removeAttribute("visibility");
    }
  }

  function hide(el) {
    el.setAttribute("display", "none");
  }

  function useTarget(el, prefix) {
    const ref = el.getAttribute("xlink:href") || el.getAttribute("href") || "";
    return ref.replace("#", "").replace(prefix, "");
  }

  function register(viewName) {
    const { root, prefix } = VIEWS[viewName];
    const svg = $("svg", root);
    svg.removeAttribute("visibility");

    const outline = svg.querySelector(`[id="${prefix}LAYER_OUTLINE"]`);
    const layer = svg.querySelector(`[id="${prefix}LAYER_EFO"]`);
    if (outline) clearStyles(outline);
    if (!layer) return;
    layer.removeAttribute("visibility");
    layer.removeAttribute("style");

    // Main elements first; then the aliases (<use>).
    const children = [...layer.children];
    const mains = children.filter((el) => el.localName !== "use");
    const aliases = children.filter((el) => el.localName === "use");

    for (const el of mains) {
      const key = el.id.slice(prefix.length);
      if (!key.startsWith("UBERON_")) {
        hide(el); // cells (CL_...) are not part of the atlas
        continue;
      }
      const structure = STRUCTURES[key];
      if (!structure) {
        console.warn("Structure without content in data.js:", key);
        hide(el);
        continue;
      }
      if (viewName === "body" && BRAIN_VIEW_ONLY.has(key)) {
        hide(el);
        continue;
      }
      clearStyles(el);
      el.classList.add("structure");
      el.style.setProperty("--c", structureColor(key, viewName));
      el.__key = key;
      registerInstance(key, viewName, el, true);
    }

    for (const el of aliases) {
      const key = useTarget(el, prefix);
      if (
        !key.startsWith("UBERON_") ||
        !STRUCTURES[key] ||
        (viewName === "body" && BRAIN_VIEW_ONLY.has(key))
      ) {
        hide(el);
        continue;
      }
      el.removeAttribute("style");
      el.classList.add("structure-alias");
      el.__key = key;
      registerInstance(key, viewName, el, false);
    }
  }

  function registerInstance(key, viewName, el, isMain) {
    const byView = (instances[key] ||= {});
    const entry = (byView[viewName] ||= { targets: [], all: [] });
    if (isMain) entry.targets.push(el);
    entry.all.push(el);
  }

  // Large structures go underneath and small ones on top, so that a small
  // organ inside a larger one stays clickable.
  function sortByArea() {
    for (const { root, prefix } of Object.values(VIEWS)) {
      const layer = $(`[id="${prefix}LAYER_EFO"]`, root);
      if (!layer) continue;
      const measured = [...layer.children].map((el) => {
        const r = el.getBoundingClientRect();
        return { el, area: r.width * r.height };
      });
      measured.sort((a, b) => b.area - a.area);
      for (const { el } of measured) layer.appendChild(el);
    }
  }

  /* ------------------------------------------------------------------
     2. Visual states
  ------------------------------------------------------------------- */

  function mark(key, className, on) {
    const byView = instances[key];
    if (!byView) return;
    for (const v of Object.values(byView)) {
      for (const el of v.targets) el.classList.toggle(className, on);
    }
  }

  function setHover(key) {
    if (state.hover === key) return;
    if (state.hover) mark(state.hover, "hovered", false);
    state.hover = key;
    if (key) mark(key, "hovered", true);
    for (const [k, button] of listButtons) button.classList.toggle("highlight", k === key);
  }

  function applyFilter() {
    for (const key of Object.keys(instances)) {
      const out = Boolean(state.filter) && STRUCTURES[key].system !== state.filter;
      mark(key, "filtered-out", out);
    }
  }

  function updateSelectionMarker() {
    for (const { root } of Object.values(VIEWS)) {
      root.classList.toggle("has-selection", Boolean(state.selected));
    }
  }

  function showView(name, withSound) {
    if (!VIEWS[name]) return;
    const changed = state.view !== name;
    state.view = name;
    for (const [n, v] of Object.entries(VIEWS)) {
      v.root.hidden = n !== name;
      v.button.setAttribute("aria-pressed", String(n === name));
    }
    hideTooltip();
    setHover(null);
    if (changed) buildList();
    if (changed && withSound) Sound.view();
  }

  /* ------------------------------------------------------------------
     3. Selection
  ------------------------------------------------------------------- */

  function select(key, origin) {
    const structure = STRUCTURES[key];
    if (!structure || !instances[key]) return;

    if (state.selected) mark(state.selected, "selected", false);
    state.selected = key;
    mark(key, "selected", true);
    updateSelectionMarker();

    // Chosen from the list: open the view where the structure looks best.
    if (origin === "list") {
      const byView = instances[key];
      if (byView[structure.view] && state.view !== structure.view) {
        showView(structure.view, false);
      } else if (!byView[state.view]) {
        showView(Object.keys(byView)[0], false);
      }
    }

    renderPanel();
    updateCurrentItem();
    $("#status").textContent = `Selecionado: ${structure.namePt}. ${SYSTEMS[structure.system].name}.`;
    writeHash();
    Sound.select();
  }

  function clearSelection() {
    if (!state.selected) return;
    mark(state.selected, "selected", false);
    state.selected = null;
    updateSelectionMarker();
    renderPanel();
    updateCurrentItem();
    $("#status").textContent = "Seleção removida.";
    writeHash();
    Sound.clear();
  }

  function writeHash() {
    try {
      const target = state.selected ? `#${state.selected}` : location.pathname + location.search;
      history.replaceState(null, "", target);
    } catch (e) {
      /* some browsers block this on file:// */
    }
  }

  function updateCurrentItem() {
    for (const [key, button] of listButtons) {
      if (key === state.selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    }
    const current = listButtons.get(state.selected);
    if (current) current.scrollIntoView({ block: "nearest" });
  }

  /* ------------------------------------------------------------------
     4. Interaction with the illustration
  ------------------------------------------------------------------- */

  const tooltip = $("#tooltip");
  const stage = $(".stage");

  function keyOfTarget(target) {
    for (let n = target; n && n.nodeType === 1; n = n.parentNode) {
      if (n.__key) return n.__key;
    }
    return null;
  }

  function showTooltip(key, event) {
    const structure = STRUCTURES[key];
    $("#tooltip-name").textContent = structure.namePt;
    $("#tooltip-system").textContent = SYSTEMS[structure.system].name;
    tooltip.hidden = false;

    const box = stage.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    let x = event.clientX - box.left + 16;
    let y = event.clientY - box.top + 18;
    if (x + width > box.width - 8) x = event.clientX - box.left - width - 16;
    if (y + height > box.height - 8) y = event.clientY - box.top - height - 12;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function hideTooltip() {
    tooltip.hidden = true;
  }

  function bindViewEvents(v) {
    v.root.addEventListener("pointermove", (event) => {
      const key = keyOfTarget(event.target);
      if (key && state.hover !== key) Sound.hover();
      setHover(key);
      if (key) showTooltip(key, event);
      else hideTooltip();
    });

    v.root.addEventListener("pointerleave", () => {
      setHover(null);
      hideTooltip();
    });

    v.root.addEventListener("click", (event) => {
      const key = keyOfTarget(event.target);
      if (key) select(key, "illustration");
      else clearSelection();
    });
  }

  /* ------------------------------------------------------------------
     5. Index: search, filters and list
  ------------------------------------------------------------------- */

  function buildFilters() {
    const box = $("#filters");
    box.replaceChildren();
    for (const [key, system] of Object.entries(SYSTEMS)) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.dataset.system = key;
      chip.setAttribute("aria-pressed", "false");

      const dot = document.createElement("span");
      dot.className = "chip-dot";
      dot.style.setProperty("--c", system.color);
      chip.append(
        dot,
        document.createTextNode(system.name.replace(/^Sistema /, "").toLowerCase())
      );

      chip.addEventListener("click", () => {
        state.filter = state.filter === key ? null : key;
        for (const c of box.children) {
          c.setAttribute("aria-pressed", String(c.dataset.system === state.filter));
        }
        applyFilter();
        buildList();
        Sound.filter();
      });
      box.append(chip);
    }
  }

  function buildList() {
    const list = $("#list");
    const previousFocus = document.activeElement?.closest?.(".item")?.dataset.key;
    list.replaceChildren();
    listButtons.clear();

    const term = normalize(state.search.trim());
    const groups = {};
    for (const s of Object.values(STRUCTURES)) {
      if (!instances[s.id]) continue;
      if (state.filter && s.system !== state.filter) continue;
      if (term) {
        const haystack = normalize(`${s.namePt} ${s.nameEn} ${SYSTEMS[s.system].name}`);
        if (!haystack.includes(term)) continue;
      }
      (groups[s.system] ||= []).push(s);
    }

    let total = 0;
    for (const [systemKey, system] of Object.entries(SYSTEMS)) {
      const items = groups[systemKey];
      if (!items) continue;
      items.sort((a, b) => a.namePt.localeCompare(b.namePt, "pt"));

      const title = document.createElement("div");
      title.className = "group-title";
      const dot = document.createElement("span");
      dot.className = "chip-dot";
      dot.style.setProperty("--c", system.color);
      title.append(dot, document.createTextNode(system.name));
      list.append(title);

      for (const s of items) {
        total++;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "item";
        button.dataset.key = s.id;

        const name = document.createElement("span");
        name.textContent = s.namePt;
        button.append(name);

        // Flags when the structure only appears in the other view.
        const inCurrentView = Boolean(instances[s.id][state.view]);
        if (!inCurrentView) {
          const other = Object.keys(instances[s.id])[0];
          const badge = document.createElement("span");
          badge.className = "item-view";
          badge.textContent = VIEWS[other].label;
          button.append(badge);
        }

        button.addEventListener("click", () => select(s.id, "list"));
        button.addEventListener("pointerenter", () => setHover(s.id));
        button.addEventListener("pointerleave", () => setHover(null));
        button.addEventListener("focus", () => setHover(s.id));
        button.addEventListener("blur", () => setHover(null));

        if (s.id === state.selected) button.setAttribute("aria-current", "true");
        listButtons.set(s.id, button);
        list.append(button);
      }
    }

    if (!total) {
      const empty = document.createElement("p");
      empty.className = "list-empty";
      empty.textContent = "Nenhuma estrutura encontrada.";
      list.append(empty);
    }

    if (previousFocus && listButtons.has(previousFocus)) listButtons.get(previousFocus).focus();
  }

  /* ------------------------------------------------------------------
     6. Information panel (tabs)
  ------------------------------------------------------------------- */

  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function textList(items) {
    const ul = el("ul", "text-list");
    for (const t of items) ul.append(el("li", null, t));
    return ul;
  }

  function formatUberon(id) {
    return id.replace("UBERON_", "UBERON:");
  }

  function emptyPanel() {
    const box = el("div", "panel-empty");
    box.append(
      el("p", "brand-label", "Nada selecionado"),
      el("h2", null, "Escolha uma estrutura para começar"),
      el(
        "p",
        null,
        "Cada região colorida da ilustração é uma estrutura anatômica real, identificada por um código da ontologia UBERON. Selecione uma para estudar sua função, os aspectos clínicos e dados de referência."
      ),
      el("p", "empty-tip", "Precisa de ajuda? Use o botão \"Como usar\" no topo.")
    );

    const total = Object.keys(instances).length;
    const count = el("p", "hint", `${total} estruturas catalogadas`);
    count.style.position = "static";
    count.style.marginTop = "1.25rem";
    box.append(count);
    return box;
  }

  function tabContent(id, s) {
    const body = document.createDocumentFragment();

    if (id === "summary") {
      body.append(el("p", "summary", s.summary));
      if (s.terms?.length) {
        const terms = el("div", "terms");
        for (const t of s.terms) terms.append(el("span", "term", t));
        body.append(terms);
      }
      if (s.openView) {
        const button = el("button", "view-action", `Abrir a vista do ${VIEWS[s.openView].label}`);
        button.type = "button";
        button.addEventListener("click", () => showView(s.openView, true));
        body.append(button);
      }
    }

    if (id === "howItWorks") {
      body.append(el("p", "section-title", "Como funciona"));
      body.append(s.howItWorks?.length ? textList(s.howItWorks) : el("p", null, "Sem informações adicionais."));
    }

    if (id === "clinical") {
      body.append(el("p", "section-title", "Aspectos clínicos"));
      body.append(s.clinical?.length ? textList(s.clinical) : el("p", null, "Sem informações adicionais."));
      body.append(el("p", "clinical-notice", "Conteúdo educativo. Não substitui a avaliação de um profissional de saúde."));
    }

    if (id === "data") {
      body.append(el("p", "section-title", "Dados de referência"));
      const table = el("table", "data-table");
      const rows = [
        ...(s.data || []),
        ["Sistema", SYSTEMS[s.system].name],
        ["Nome em inglês", s.nameEn],
        ["Identificador", formatUberon(s.id)],
      ];
      for (const [label, value] of rows) {
        const tr = document.createElement("tr");
        tr.append(el("th", null, label), el("td", null, value));
        table.append(tr);
      }
      body.append(table);
    }
    return body;
  }

  function selectTab(id, withSound) {
    const index = TABS.findIndex((t) => t.id === id);
    if (index < 0) return;
    const changed = state.tab !== id;
    state.tab = id;
    TABS.forEach((t) => {
      const tab = $(`#tab-${t.id}`);
      const content = $(`#tab-content-${t.id}`);
      if (!tab || !content) return;
      const active = t.id === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      content.hidden = !active;
    });
    if (changed && withSound) Sound.tab(index);
  }

  // Previous / next structure, in the order the index is showing right now.
  function step(direction) {
    const keys = [...listButtons.keys()];
    if (!keys.length) return;
    const at = keys.indexOf(state.selected);
    const next = keys[(at + direction + keys.length) % keys.length];
    select(next, "list");
    // The panel was redrawn: put the focus back on the button just used.
    $("#panel .panel-step")?.children[direction < 0 ? 0 : 1]?.focus();
  }

  function stepButtons() {
    const box = el("div", "panel-step");
    const previous = el("button", null, "Anterior");
    const next = el("button", null, "Próxima");
    previous.type = next.type = "button";
    previous.setAttribute("aria-label", "Estrutura anterior do índice");
    next.setAttribute("aria-label", "Próxima estrutura do índice");
    previous.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    box.append(previous, next);
    return box;
  }

  function renderPanel() {
    const panel = $("#panel");
    panel.replaceChildren();

    if (!state.selected) {
      panel.append(emptyPanel());
      return;
    }

    const s = STRUCTURES[state.selected];
    const system = SYSTEMS[s.system];

    const head = el("div", "panel-head");
    const tag = el("span", "system-tag");
    const dot = el("span", "chip-dot");
    dot.style.setProperty("--c", system.color);
    tag.append(dot, document.createTextNode(system.name));
    const top = el("div", "panel-top");
    top.append(tag, stepButtons());
    head.append(top, el("h2", null, s.namePt), el("p", "name-en", s.nameEn));
    panel.append(head);

    const tabList = el("div", "tabs");
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", `Informações sobre ${s.namePt}`);
    for (const t of TABS) {
      const button = el("button", "tab", t.label);
      button.type = "button";
      button.id = `tab-${t.id}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `tab-content-${t.id}`);
      button.addEventListener("click", () => selectTab(t.id, true));
      tabList.append(button);
    }
    tabList.addEventListener("keydown", (event) => {
      const current = TABS.findIndex((t) => t.id === state.tab);
      let next = null;
      if (event.key === "ArrowRight") next = (current + 1) % TABS.length;
      if (event.key === "ArrowLeft") next = (current - 1 + TABS.length) % TABS.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = TABS.length - 1;
      if (next === null) return;
      event.preventDefault();
      selectTab(TABS[next].id, true);
      $(`#tab-${TABS[next].id}`).focus();
    });
    panel.append(tabList);

    for (const t of TABS) {
      const content = el("div", "tab-content");
      content.id = `tab-content-${t.id}`;
      content.setAttribute("role", "tabpanel");
      content.setAttribute("aria-labelledby", `tab-${t.id}`);
      content.tabIndex = 0;
      content.append(tabContent(t.id, s));
      panel.append(content);
    }
    selectTab(state.tab, false);
  }

  /* ------------------------------------------------------------------
     7. Top controls
  ------------------------------------------------------------------- */

  function bindControls() {
    VIEWS.body.button.addEventListener("click", () => showView("body", true));
    VIEWS.brain.button.addEventListener("click", () => showView("brain", true));

    const soundButton = $("#btn-sound");
    const soundLabel = $("#sound-state");
    const updateSound = () => {
      const on = Sound.isEnabled();
      soundButton.setAttribute("aria-pressed", String(on));
      soundLabel.textContent = on ? "ligado" : "desligado";
    };
    updateSound();
    soundButton.addEventListener("click", () => {
      Sound.toggle();
      updateSound();
    });

    $("#search").addEventListener("input", (event) => {
      state.search = event.target.value;
      buildList();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.selected && !$("#help").open) clearSelection();
    });
  }

  /* ------------------------------------------------------------------
     8. Startup
  ------------------------------------------------------------------- */

  function init() {
    register("body");
    register("brain");
    sortByArea(); // needs both views visible to measure

    bindViewEvents(VIEWS.body);
    bindViewEvents(VIEWS.brain);
    bindControls();
    buildFilters();

    // Initial state from the address: #UBERON_... and ?tab=... &view=...
    const params = new URLSearchParams(location.search);
    const initialTab = params.get("tab");
    if (TABS.some((t) => t.id === initialTab)) state.tab = initialTab;
    const initialView = params.get("view");

    showView(VIEWS[initialView] ? initialView : "body", false);
    buildList();
    renderPanel();

    const initialKey = location.hash.slice(1);
    if (STRUCTURES[initialKey] && instances[initialKey]) {
      const structure = STRUCTURES[initialKey];
      if (!VIEWS[initialView] && instances[initialKey][structure.view]) showView(structure.view, false);
      selectSilently(initialKey);
    }
  }

  // Selection coming from the address: silent, since the browser blocks audio
  // before a user gesture.
  function selectSilently(key) {
    const structure = STRUCTURES[key];
    state.selected = key;
    mark(key, "selected", true);
    updateSelectionMarker();
    renderPanel();
    updateCurrentItem();
    $("#status").textContent = `Selecionado: ${structure.namePt}. ${SYSTEMS[structure.system].name}.`;
  }

  init();
})();
