import { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { BODY_REGIONS, LAYERS, SYSTEMS_3D, layerOfSystem } from '../../data/systems3d.js';
import { entryFrom2D, entryFrom3D } from '../../data/entries.js';
import { normalizeText } from '../../lib/text.js';
import { Sound } from '../../lib/sound.js';
import IndexList from '../../components/IndexList.jsx';
import StructurePanel from '../../components/StructurePanel.jsx';
import Tooltip from '../../components/Tooltip.jsx';
import Toolbar3D from './Toolbar3D.jsx';
import Viewer3D from './Viewer3D.jsx';

const CHIPS = LAYERS.map((layer) => ({
  id: layer.id,
  label: layer.label.toLowerCase(),
  color: SYSTEMS_3D[layer.systems[0]].color,
}));

const initialLayers = () => Object.fromEntries(LAYERS.map((l) => [l.id, l.defaultOn]));

// selection: { ids: [...], via } or null. `via` is the 2D structure (UBERON id)
// the selection came from, when one 2D structure stands for several 3D parts.
export default function Atlas3D({ ref, manifest, catalog, active, selection, onSelect, onAction }) {
  const [search, setSearch] = useState('');
  const [chip, setChip] = useState(null);
  const [hover, setHover] = useState(null); // { id, point }
  const [layers, setLayers] = useState(initialLayers);
  const [fade, setFade] = useState(true);
  const [status, setStatus] = useState({ loading: [], error: null });
  const viewerRef = useRef(null);
  const stageRef = useRef(null);
  const skipFocus = useRef(false); // a click in the scene must not move the camera

  const selectedIds = selection?.ids ?? [];
  const primaryId = selectedIds[0] ?? null;

  useImperativeHandle(ref, () => ({
    focusRegion(id) {
      const region = BODY_REGIONS.find((r) => r.id === id);
      if (!region?.box) viewerRef.current?.reset();
      else viewerRef.current?.focusRegion(...region.box);
    },
  }));

  const shownSystems = useMemo(() => LAYERS.filter((l) => layers[l.id]).flatMap((l) => l.systems), [layers]);

  // A structure that is chosen must be visible: turn its layer on.
  useEffect(() => {
    const needed = new Set(selectedIds.map((id) => layerOfSystem(catalog.byId.get(id)?.system)?.id).filter(Boolean));
    setLayers((previous) => {
      const missing = [...needed].filter((id) => !previous[id]);
      return missing.length ? { ...previous, ...Object.fromEntries(missing.map((id) => [id, true])) } : previous;
    });
    if (skipFocus.current) skipFocus.current = false;
    else if (selectedIds.length) viewerRef.current?.focusIds(selectedIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIds.join('|')]);

  const groups = useMemo(() => {
    const term = normalizeText(search.trim());
    const chipSystems = chip ? LAYERS.find((l) => l.id === chip).systems : null;
    const bySystem = new Map();
    for (const s of catalog.list) {
      if (chipSystems && !chipSystems.includes(s.system)) continue;
      if (term && !s.searchText.includes(term)) continue;
      if (!bySystem.has(s.system)) bySystem.set(s.system, []);
      bySystem.get(s.system).push({ id: s.id, label: s.listLabel, badge: s.hasText ? null : 'inglês', hasText: s.hasText });
    }
    return Object.entries(SYSTEMS_3D)
      .filter(([system]) => bySystem.has(system))
      .map(([system, info]) => ({
        id: system,
        title: info.name,
        color: info.color,
        // Structures with text first, then the ones that are only in English.
        items: bySystem.get(system).sort((a, b) => b.hasText - a.hasText || a.label.localeCompare(b.label, 'pt')),
      }));
  }, [catalog, search, chip]);

  function select(ids, origin) {
    if (origin === 'scene') skipFocus.current = true;
    onSelect(ids.length ? { ids, via: null } : null);
    Sound[ids.length ? 'select' : 'clear']();
  }

  function step(direction) {
    const ids = groups.flatMap((g) => g.items.map((i) => i.id));
    if (!ids.length) return;
    const at = ids.indexOf(primaryId);
    select([ids[(at + direction + ids.length) % ids.length]], 'list');
  }

  // What the panel shows: the 2D text when the selection stands for a 2D structure.
  const entry = useMemo(() => {
    if (!primaryId) return null;
    if (selection.via) {
      const from2D = entryFrom2D(selection.via, catalog);
      return {
        ...from2D,
        actions: [{ id: 'open-2d', uberon: selection.via, label: 'Ver no 2D' }],
        note: `Mostrando no 3D: ${selectedIds.length} ${selectedIds.length === 1 ? 'peça' : 'peças'} do modelo.`,
      };
    }
    return entryFrom3D(catalog.byId.get(primaryId));
  }, [primaryId, selection, selectedIds.length, catalog]);

  const hovered = hover ? catalog.byId.get(hover.id) : null;
  const withText = useMemo(() => catalog.list.filter((s) => s.hasText).length, [catalog]);

  function toggleLayer(id) {
    setLayers((previous) => ({ ...previous, [id]: !previous[id] }));
    Sound.filter();
  }

  return (
    <>
      <IndexList
        idPrefix="3d"
        placeholder="Ex.: glúteo, quadríceps, tíbia"
        search={search}
        onSearch={setSearch}
        chips={CHIPS}
        activeChip={chip}
        onChip={(id) => {
          setChip(id);
          Sound.filter();
        }}
        groups={groups}
        selectedId={primaryId}
        highlightId={hover?.id}
        onSelect={(id) => select([id], 'list')}
        onHover={(id) => setHover(id ? { id, point: null } : null)}
        collapsible
      />

      <main className="stage stage-3d" id="stage-3d" aria-label="Modelo 3D do corpo humano" ref={stageRef}>
        <Toolbar3D
          layers={layers}
          onLayer={toggleLayer}
          fade={fade}
          onFade={() => setFade((f) => !f)}
          onView={(name) => viewerRef.current?.setView(name)}
          onReset={() => viewerRef.current?.reset()}
          status={status}
        />

        <Viewer3D
          ref={viewerRef}
          manifest={manifest}
          catalog={catalog}
          active={active}
          shownSystems={shownSystems}
          selectedIds={selectedIds}
          fade={fade}
          hoverId={hover?.id ?? null}
          onHover={(id, event) => setHover(id ? { id, point: { clientX: event.clientX, clientY: event.clientY } } : null)}
          onPick={(id) => (id ? select([id], 'scene') : select([], 'scene'))}
          onStatus={setStatus}
        />

        <p className="hint">Arraste para girar. Roda do mouse para aproximar. Clique para estudar.</p>
        <Tooltip
          containerRef={stageRef}
          point={hover?.point}
          name={hovered && (hovered.curated ? hovered.label : hovered.nameEn)}
          detail={hovered && `${SYSTEMS_3D[hovered.system].name}${hovered.sideLabel ? ` · ${hovered.sideLabel}` : ''}`}
        />
      </main>

      <StructurePanel
        id="panel-3d"
        idPrefix="p3d"
        entry={entry}
        empty={{
          title: 'Gire o corpo e escolha uma estrutura',
          text: 'Cada músculo, osso e órgão é uma peça separada do modelo BodyParts3D, identificada pela Terminologia Anatômica. As camadas no topo escolhem o que aparece, e cada uma só é carregada quando você a liga.',
          count: `${catalog.list.length} estruturas, ${withText} com texto de estudo`,
        }}
        onStep={step}
        onAction={onAction}
      />
    </>
  );
}
