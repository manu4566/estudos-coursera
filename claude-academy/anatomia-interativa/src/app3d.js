// 3D mode: interface logic (mode switch, index, information panel).
// Depends on REGIONS_3D and STRUCTURES_3D (data3d.js), on MODEL_3D (the
// embedded geometry), on window.Viewer3D (viewer3d.js) and on Sound (audio.js).

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);

  const TABS = [
    { id: "summary", label: "Resumo" },
    { id: "action", label: "Função" },
    { id: "clinical", label: "Clínica" },
    { id: "data", label: "Dados" },
  ];

  const TYPE_LABEL = { muscle: "Músculo", bone: "Osso" };

  const state = { mode: "2d", selected: null, tab: "summary", search: "" };
  let viewer = null;
  const listButtons = new Map();

  const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  const sound = (name, ...args) => window.Sound?.[name]?.(...args);

  /* ------------------------------------------------------------------
     1. Mode switch (2D / 3D)
  ------------------------------------------------------------------- */

  function setMode(mode, withSound) {
    if (mode === state.mode) return;
    state.mode = mode;
    const is3d = mode === "3d";

    $("#layout-2d").hidden = is3d;
    $("#layout-3d").hidden = !is3d;
    $("#view-switch").hidden = is3d;
    $("#region-switch").hidden = !is3d;
    updateHelp();
    $("#btn-mode-2d").setAttribute("aria-pressed", String(!is3d));
    $("#btn-mode-3d").setAttribute("aria-pressed", String(is3d));

    if (is3d) ensureViewer();
    viewer?.setActive(is3d);
    writeUrl();
    if (withSound) sound("view");
  }

  /* ---- "Como usar" window ---- */

  function updateHelp() {
    const is3d = state.mode === "3d";
    $("#help-2d").hidden = is3d;
    $("#help-3d").hidden = !is3d;
    $("#help-mode").textContent = is3d ? "Modo 3D" : "Modo 2D";
  }

  function bindHelp() {
    const dialog = $("#help");
    const button = $("#btn-help");
    button.addEventListener("click", () => {
      updateHelp();
      dialog.showModal();
      button.setAttribute("aria-expanded", "true");
    });
    dialog.addEventListener("close", () => button.setAttribute("aria-expanded", "false"));
    $("#help-close").addEventListener("click", () => dialog.close());
    // A click on the dark backdrop closes it too.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  function writeUrl() {
    try {
      const params = new URLSearchParams(location.search);
      if (state.mode === "3d") params.set("mode", "3d");
      else params.delete("mode");
      const query = params.toString() ? `?${params}` : "";
      const hash = state.mode === "3d" && state.selected ? `#${state.selected}` : "";
      history.replaceState(null, "", location.pathname + query + hash);
    } catch (e) {
      /* some browsers block this on file:// */
    }
  }

  /* ------------------------------------------------------------------
     2. Viewer
  ------------------------------------------------------------------- */

  const tooltip = $("#tooltip-3d");
  const stage = $("#stage-3d");

  function showTooltip(keyName, event) {
    const s = STRUCTURES_3D[keyName];
    $("#tooltip-3d-name").textContent = s.namePt;
    $("#tooltip-3d-type").textContent = `${TYPE_LABEL[s.type]} · ${s.nameTa}`;
    tooltip.hidden = false;

    const box = stage.getBoundingClientRect();
    let x = event.clientX - box.left + 16;
    let y = event.clientY - box.top + 18;
    if (x + tooltip.offsetWidth > box.width - 8) x = event.clientX - box.left - tooltip.offsetWidth - 16;
    if (y + tooltip.offsetHeight > box.height - 8) y = event.clientY - box.top - tooltip.offsetHeight - 12;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function ensureViewer() {
    if (viewer || state.failed) return;
    const host = $("#viewer-host");
    try {
      viewer = Viewer3D.create({
        host,
        model: MODEL_3D,
        structures: STRUCTURES_3D,
        onHover(keyName, event) {
          for (const [k, button] of listButtons) button.classList.toggle("highlight", k === keyName);
          if (keyName) {
            showTooltip(keyName, event);
          } else {
            tooltip.hidden = true;
          }
        },
        onPick(keyName) {
          if (keyName) select(keyName, "scene");
          else clearSelection();
        },
      });
    } catch (error) {
      state.failed = true;
      console.error("3D viewer failed:", error);
      const message = el(
        "p",
        "viewer-error",
        "Não foi possível iniciar o 3D neste navegador. Verifique se a aceleração de hardware (WebGL) está ativada."
      );
      host.append(message);
    }
  }

  /* ------------------------------------------------------------------
     3. Selection
  ------------------------------------------------------------------- */

  function select(keyName, origin) {
    const s = STRUCTURES_3D[keyName];
    if (!s) return;
    state.selected = keyName;
    viewer?.select(keyName, { zoom: origin === "list" });
    renderPanel();
    updateCurrentItem();
    $("#status").textContent = `Selecionado: ${s.namePt}. ${TYPE_LABEL[s.type]}.`;
    writeUrl();
    sound("select");
  }

  function selectSilently(keyName) {
    if (!STRUCTURES_3D[keyName]) return;
    state.selected = keyName;
    viewer?.select(keyName, { zoom: true });
    renderPanel();
    updateCurrentItem();
  }

  function clearSelection() {
    if (!state.selected) return;
    state.selected = null;
    viewer?.select(null);
    renderPanel();
    updateCurrentItem();
    $("#status").textContent = "Seleção removida.";
    writeUrl();
    sound("clear");
  }

  function updateCurrentItem() {
    for (const [k, button] of listButtons) {
      if (k === state.selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    }
    listButtons.get(state.selected)?.scrollIntoView({ block: "nearest" });
  }

  /* ------------------------------------------------------------------
     4. Index
  ------------------------------------------------------------------- */

  function buildList() {
    const list = $("#list-3d");
    const previousFocus = document.activeElement?.closest?.("#list-3d .item")?.dataset.key;
    list.replaceChildren();
    listButtons.clear();

    const term = normalize(state.search.trim());
    let total = 0;

    for (const region of REGIONS_3D) {
      const items = Object.values(STRUCTURES_3D)
        .filter((s) => s.region === region.id)
        .filter((s) => !term || normalize(`${s.namePt} ${s.nameTa} ${s.nameEn} ${s.group ?? ""} ${s.searchTerms ?? ""}`).includes(term))
        .sort((a, b) => a.namePt.localeCompare(b.namePt, "pt"));
      if (!items.length) continue;

      list.append(el("div", "group-title", region.name));
      for (const s of items) {
        total++;
        const button = el("button", "item");
        button.type = "button";
        button.dataset.key = s.key;
        button.append(el("span", null, s.namePt));
        button.addEventListener("click", () => select(s.key, "list"));
        button.addEventListener("pointerenter", () => viewer?.setHover(s.key));
        button.addEventListener("pointerleave", () => viewer?.setHover(null));
        button.addEventListener("focus", () => viewer?.setHover(s.key));
        button.addEventListener("blur", () => viewer?.setHover(null));
        if (s.key === state.selected) button.setAttribute("aria-current", "true");
        listButtons.set(s.key, button);
        list.append(button);
      }
    }

    if (!total) list.append(el("p", "list-empty", "Nenhuma estrutura encontrada."));
    if (previousFocus && listButtons.has(previousFocus)) listButtons.get(previousFocus).focus();
  }

  /* ------------------------------------------------------------------
     5. Panel
  ------------------------------------------------------------------- */

  function textList(items) {
    const ul = el("ul", "text-list");
    for (const t of items) ul.append(el("li", null, t));
    return ul;
  }

  function emptyPanel() {
    const box = el("div", "panel-empty");
    box.append(
      el("p", "brand-label", "Nada selecionado"),
      el("h2", null, "Gire o membro inferior e escolha uma estrutura"),
      el(
        "p",
        null,
        "Este protótipo mostra o quadril, a coxa, a perna e o pé esquerdos, com cada músculo e osso separado e identificado pela Terminologia Anatômica."
      ),
      el("p", "empty-tip", "Precisa de ajuda? Use o botão \"Como usar\" no topo.")
    );

    const count = el("p", "hint", `${Object.keys(STRUCTURES_3D).length} estruturas neste recorte`);
    count.style.position = "static";
    count.style.marginTop = "1.25rem";
    box.append(count);
    return box;
  }

  function tabContent(id, s) {
    const body = document.createDocumentFragment();

    if (id === "summary") body.append(el("p", "summary", s.summary));

    if (id === "action") {
      body.append(el("p", "section-title", s.type === "bone" ? "Para que serve" : "Ações"));
      body.append(textList(s.action));
    }

    if (id === "clinical") {
      body.append(el("p", "section-title", "Aspectos clínicos"));
      body.append(textList(s.clinical));
      body.append(el("p", "clinical-notice", "Conteúdo educativo. Não substitui a avaliação de um profissional de saúde."));
    }

    if (id === "data") {
      body.append(el("p", "section-title", "Dados de referência"));
      const region = REGIONS_3D.find((r) => r.id === s.region)?.name ?? "";
      const rows =
        s.type === "muscle"
          ? [
              ["Origem", s.origin],
              ["Inserção", s.insertion],
              ["Inervação", s.nerve],
              ["Irrigação", s.artery],
            ]
          : [...s.facts];
      if (s.group) rows.push(["Grupo muscular", s.group]);
      rows.push(["Região", region], ["Nome anatômico", s.nameTa], ["Nome em inglês", s.nameEn]);

      const table = el("table", "data-table");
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
    for (const t of TABS) {
      const tab = $(`#tab3d-${t.id}`);
      const content = $(`#tab3d-content-${t.id}`);
      if (!tab || !content) continue;
      const active = t.id === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      content.hidden = !active;
    }
    if (changed && withSound) sound("tab", index);
  }

  // Previous / next structure, in the order the index is showing right now.
  function step(direction) {
    const keys = [...listButtons.keys()];
    if (!keys.length) return;
    const at = keys.indexOf(state.selected);
    select(keys[(at + direction + keys.length) % keys.length], "list");
    // The panel was redrawn: put the focus back on the button just used.
    $("#panel-3d .panel-step")?.children[direction < 0 ? 0 : 1]?.focus();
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
    const panel = $("#panel-3d");
    panel.replaceChildren();

    if (!state.selected) {
      panel.append(emptyPanel());
      return;
    }

    const s = STRUCTURES_3D[state.selected];
    const head = el("div", "panel-head");
    const tag = el("span", "system-tag");
    const dot = el("span", "chip-dot");
    dot.style.setProperty("--c", s.type === "bone" ? "#bfa987" : "#a85b50");
    tag.append(dot, document.createTextNode(`${TYPE_LABEL[s.type]} · ${REGIONS_3D.find((r) => r.id === s.region).name}`));
    const top = el("div", "panel-top");
    top.append(tag, stepButtons());
    head.append(top, el("h2", null, s.namePt), el("p", "name-en", `${s.nameTa} · ${s.nameEn}`));
    panel.append(head);

    const tabList = el("div", "tabs");
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", `Informações sobre ${s.namePt}`);
    for (const t of TABS) {
      const button = el("button", "tab", t.label);
      button.type = "button";
      button.id = `tab3d-${t.id}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `tab3d-content-${t.id}`);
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
      $(`#tab3d-${TABS[next].id}`).focus();
    });
    panel.append(tabList);

    for (const t of TABS) {
      const content = el("div", "tab-content");
      content.id = `tab3d-content-${t.id}`;
      content.setAttribute("role", "tabpanel");
      content.setAttribute("aria-labelledby", `tab3d-${t.id}`);
      content.tabIndex = 0;
      content.append(tabContent(t.id, s));
      panel.append(content);
    }
    selectTab(state.tab, false);
  }

  /* ------------------------------------------------------------------
     6. Controls
  ------------------------------------------------------------------- */

  function toggleButton(id, onChange) {
    const button = $(id);
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(on));
      onChange(on);
      sound("filter");
    });
  }

  function bindControls() {
    $("#btn-mode-2d").addEventListener("click", () => setMode("2d", true));
    $("#btn-mode-3d").addEventListener("click", () => setMode("3d", true));

    bindHelp();

    for (const button of document.querySelectorAll("[data-region3d]")) {
      button.addEventListener("click", () => {
        const id = button.dataset.region3d;
        if (id === "all") {
          viewer?.reset();
        } else {
          const spec = REGION_FOCUS_3D[id];
          const keys = Object.values(STRUCTURES_3D)
            .filter((s) => spec.regions.includes(s.region) || spec.extra.includes(s.key))
            .map((s) => s.key);
          viewer?.focusKeys(keys);
        }
        sound("view");
      });
    }

    toggleButton("#btn-layer-muscle", (on) => viewer?.setLayer("muscle", on));
    toggleButton("#btn-layer-bone", (on) => viewer?.setLayer("bone", on));
    toggleButton("#btn-fade", (on) => viewer?.setFade(on));

    for (const button of document.querySelectorAll("[data-view3d]")) {
      button.addEventListener("click", () => {
        if (button.dataset.view3d === "reset") viewer?.reset();
        else viewer?.setView(button.dataset.view3d);
      });
    }

    $("#search-3d").addEventListener("input", (event) => {
      state.search = event.target.value;
      buildList();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.mode === "3d" && !$("#help").open) clearSelection();
    });
  }

  /* ------------------------------------------------------------------
     7. Startup
  ------------------------------------------------------------------- */

  function init() {
    bindControls();
    buildList();
    renderPanel();

    const params = new URLSearchParams(location.search);
    const hashKey = location.hash.slice(1);
    if (params.get("mode") === "3d" || STRUCTURES_3D[hashKey]) {
      setMode("3d", false);
      if (STRUCTURES_3D[hashKey]) selectSilently(hashKey);
    }
  }

  init();
})();
