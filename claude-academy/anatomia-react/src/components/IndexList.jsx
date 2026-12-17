import { useEffect, useRef, useState } from 'react';

// Search box, filter chips and a list of items grouped by system.
// With `collapsible`, groups start closed (the 3D catalog has over a thousand
// items) and open by themselves when searching or when they hold the selection.
//
// group: { id, title, color, items: [{ id, label, badge }] }
export default function IndexList({
  idPrefix,
  placeholder,
  search,
  onSearch,
  chips,
  activeChip,
  onChip,
  groups,
  selectedId,
  highlightId,
  onSelect,
  onHover,
  collapsible = false,
}) {
  const [openGroups, setOpenGroups] = useState(() => new Set());
  const listRef = useRef(null);
  const searching = search.trim() !== '';

  function toggleGroup(id) {
    setOpenGroups((previous) => {
      const next = new Set(previous);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  // Keep the selected item in view, even when the selection came from elsewhere.
  useEffect(() => {
    if (!selectedId) return;
    listRef.current?.querySelector('.item[aria-current="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selectedId]);

  const searchId = idPrefix === '2d' ? 'search' : `search-${idPrefix}`;
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <aside className="index" aria-label="Índice de estruturas">
      <div className="index-top">
        <label className="field-label" htmlFor={searchId}>
          Buscar estrutura
        </label>
        <input
          id={searchId}
          className="field"
          type="search"
          placeholder={placeholder}
          autoComplete="off"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
        <div className="filters" role="group" aria-label="Filtrar por sistema">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="chip"
              aria-pressed={activeChip === chip.id}
              onClick={() => onChip(activeChip === chip.id ? null : chip.id)}
            >
              <span className="chip-dot" style={{ '--c': chip.color }} />
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      <div className="list" id={idPrefix === '2d' ? 'list' : `list-${idPrefix}`} ref={listRef}>
        {groups.map((group) => {
          const open = !collapsible || searching || openGroups.has(group.id) || group.items.some((i) => i.id === selectedId);
          return (
            <div key={group.id}>
              {collapsible ? (
                <button type="button" className="group-title group-toggle" aria-expanded={open} onClick={() => toggleGroup(group.id)}>
                  <span className="chip-dot" style={{ '--c': group.color }} />
                  <span>{group.title}</span>
                  <span className="group-count">{group.items.length}</span>
                </button>
              ) : (
                <div className="group-title">
                  <span className="chip-dot" style={{ '--c': group.color }} />
                  {group.title}
                </div>
              )}
              {open &&
                group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`item${item.id === highlightId ? ' highlight' : ''}`}
                    data-key={item.id}
                    aria-current={item.id === selectedId ? 'true' : undefined}
                    onClick={() => onSelect(item.id)}
                    onPointerEnter={() => onHover(item.id)}
                    onPointerLeave={() => onHover(null)}
                    onFocus={() => onHover(item.id)}
                    onBlur={() => onHover(null)}
                  >
                    <span>{item.label}</span>
                    {item.badge && <span className="item-view">{item.badge}</span>}
                  </button>
                ))}
            </div>
          );
        })}
        {total === 0 && <p className="list-empty">Nenhuma estrutura encontrada.</p>}
      </div>
    </aside>
  );
}
