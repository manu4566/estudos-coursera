import { useMemo, useRef, useState } from 'react';
import { SYSTEMS_2D, STRUCTURES_2D } from '../../data/structures2d.js';
import { entryFrom2D } from '../../data/entries.js';
import { AVAILABILITY, VIEWS_2D } from '../../lib/svg2d.js';
import { normalizeText } from '../../lib/text.js';
import { Sound } from '../../lib/sound.js';
import IndexList from '../../components/IndexList.jsx';
import StructurePanel from '../../components/StructurePanel.jsx';
import Tooltip from '../../components/Tooltip.jsx';
import Viewer2D from './Viewer2D.jsx';

const CHIPS = Object.entries(SYSTEMS_2D).map(([id, s]) => ({
  id,
  label: s.name.replace(/^Sistema /, '').toLowerCase(),
  color: s.color,
}));

const TOTAL = Object.keys(AVAILABILITY).length;

export default function Atlas2D({ view, onView, selectedId, onSelect, catalog, onAction }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(null);
  const [hover, setHover] = useState(null); // { id, point }
  const stageRef = useRef(null);

  const groups = useMemo(() => {
    const term = normalizeText(search.trim());
    const result = [];
    for (const [systemId, system] of Object.entries(SYSTEMS_2D)) {
      if (filter && systemId !== filter) continue;
      const items = Object.values(STRUCTURES_2D)
        .filter((s) => s.system === systemId && AVAILABILITY[s.id])
        .filter((s) => !term || normalizeText(`${s.namePt} ${s.nameEn} ${system.name}`).includes(term))
        .sort((a, b) => a.namePt.localeCompare(b.namePt, 'pt'))
        .map((s) => ({
          id: s.id,
          label: s.namePt,
          // Says where the structure is when it is not in the view being shown.
          badge: AVAILABILITY[s.id][view] ? null : VIEWS_2D[Object.keys(AVAILABILITY[s.id])[0]].label,
        }));
      if (items.length) result.push({ id: systemId, title: system.name, color: system.color, items });
    }
    return result;
  }, [search, filter, view]);

  function select(id, origin) {
    if (id) {
      // From the list, open the view where the structure looks best.
      if (origin === 'list') {
        const where = AVAILABILITY[id];
        if (where[STRUCTURES_2D[id].view] && view !== STRUCTURES_2D[id].view) onView(STRUCTURES_2D[id].view, false);
        else if (!where[view]) onView(Object.keys(where)[0], false);
      }
      onSelect(id);
      Sound.select();
    } else if (selectedId) {
      onSelect(null);
      Sound.clear();
    }
  }

  // The sound plays when the pointer ENTERS a structure, not on every move.
  const hoveredId = useRef(null);
  function hoverStructure(id, event) {
    if (id && hoveredId.current !== id) Sound.hover();
    hoveredId.current = id;
    setHover(id ? { id, point: event ? { clientX: event.clientX, clientY: event.clientY } : null } : null);
  }

  function step(direction) {
    const ids = groups.flatMap((g) => g.items.map((i) => i.id));
    if (!ids.length) return;
    const at = ids.indexOf(selectedId);
    select(ids[(at + direction + ids.length) % ids.length], 'list');
  }

  const entry = selectedId ? entryFrom2D(selectedId, catalog) : null;
  const hovered = hover ? STRUCTURES_2D[hover.id] : null;

  return (
    <>
      <IndexList
        idPrefix="2d"
        placeholder="Ex.: coração, hipocampo, rim"
        search={search}
        onSearch={setSearch}
        chips={CHIPS}
        activeChip={filter}
        onChip={(id) => {
          setFilter(id);
          Sound.filter();
        }}
        groups={groups}
        selectedId={selectedId}
        highlightId={hover?.id}
        onSelect={(id) => select(id, 'list')}
        onHover={(id) => hoverStructure(id, null)}
      />

      <Viewer2D
        view={view}
        selectedId={selectedId}
        hoverId={hover?.id ?? null}
        filterSystem={filter}
        onSelect={(id) => select(id, 'illustration')}
        onHover={hoverStructure}
      >
        <div ref={stageRef} className="stage-overlay">
          <p className="hint">Passe o mouse para identificar. Clique para estudar.</p>
          <Tooltip
            containerRef={stageRef}
            point={hover?.point}
            name={hovered?.namePt}
            detail={hovered && SYSTEMS_2D[hovered.system].name}
          />
        </div>
      </Viewer2D>

      <StructurePanel
        id="panel"
        idPrefix="p2d"
        entry={entry}
        empty={{
          title: 'Escolha uma estrutura para começar',
          text: 'Cada região colorida da ilustração é uma estrutura anatômica real, identificada por um código da ontologia UBERON. Selecione uma para estudar sua função, os aspectos clínicos e dados de referência.',
          count: `${TOTAL} estruturas catalogadas`,
        }}
        onStep={step}
        onAction={onAction}
      />
    </>
  );
}
