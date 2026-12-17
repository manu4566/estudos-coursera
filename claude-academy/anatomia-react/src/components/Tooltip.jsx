import { useLayoutEffect, useRef } from 'react';

// Small label that follows the pointer inside `containerRef`. Placed after
// render, once its own size is known, so it never sticks out of the stage.
export default function Tooltip({ containerRef, point, name, detail }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const tip = ref.current;
    const container = containerRef.current;
    if (!tip || !container || !point) return;
    const box = container.getBoundingClientRect();
    let x = point.clientX - box.left + 16;
    let y = point.clientY - box.top + 18;
    if (x + tip.offsetWidth > box.width - 8) x = point.clientX - box.left - tip.offsetWidth - 16;
    if (y + tip.offsetHeight > box.height - 8) y = point.clientY - box.top - tip.offsetHeight - 12;
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  });

  if (!point) return null;
  return (
    <div className="tooltip-box" role="presentation" ref={ref}>
      <span className="tooltip-name">{name}</span>
      <span className="tooltip-system">{detail}</span>
    </div>
  );
}
