import { useEffect, useLayoutEffect, useRef } from 'react';
import { STRUCTURES_2D } from '../../data/structures2d.js';
import { keyOfTarget, registerView, sortByArea, VIEWS_2D } from '../../lib/svg2d.js';

// The two Anatomogram illustrations. React only injects the SVG strings; the
// classes that show hover, selection and filters are set from the props.
export default function Viewer2D({ view, selectedId, hoverId, filterSystem, onSelect, onHover, children }) {
  const roots = { body: useRef(null), brain: useRef(null) };
  const targets = useRef(new Map()); // key -> every element that takes the state classes

  // Runs once, with both views laid out, because sorting needs their size.
  useLayoutEffect(() => {
    targets.current = new Map();
    for (const name of Object.keys(VIEWS_2D)) {
      const root = roots[name].current;
      for (const [key, elements] of registerView(root, name)) {
        targets.current.set(key, [...(targets.current.get(key) ?? []), ...elements]);
      }
    }
    for (const name of Object.keys(VIEWS_2D)) sortByArea(roots[name].current, name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    for (const [key, elements] of targets.current) {
      const filteredOut = Boolean(filterSystem) && STRUCTURES_2D[key].system !== filterSystem;
      for (const el of elements) {
        el.classList.toggle('selected', key === selectedId);
        el.classList.toggle('hovered', key === hoverId);
        el.classList.toggle('filtered-out', filteredOut);
      }
    }
  }, [selectedId, hoverId, filterSystem]);

  return (
    <main
      className="stage"
      aria-label="Ilustração anatômica"
      onPointerMove={(event) => onHover(keyOfTarget(event.target), event)}
      onPointerLeave={() => onHover(null)}
      onClick={(event) => onSelect(keyOfTarget(event.target))}
    >
      {Object.entries(VIEWS_2D).map(([name, { svg }]) => (
        <div
          key={name}
          id={`view-${name}`}
          ref={roots[name]}
          className={`view${selectedId ? ' has-selection' : ''}`}
          data-active={view === name}
          aria-hidden={view !== name}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ))}
      {children}
    </main>
  );
}
