import { useRef } from 'react';

// Accessible tabs (ARIA): arrow keys, Home and End move between them.
export default function Tabs({ idPrefix, label, tabs, value, onChange }) {
  const listRef = useRef(null);

  function onKeyDown(event) {
    const current = tabs.findIndex((t) => t.id === value);
    let next = null;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    onChange(tabs[next].id);
    listRef.current.children[next].focus();
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            role="tab"
            aria-selected={tab.id === value}
            aria-controls={`${idPrefix}-content-${tab.id}`}
            tabIndex={tab.id === value ? 0 : -1}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className="tab-content"
          id={`${idPrefix}-content-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${tab.id}`}
          tabIndex={0}
          hidden={tab.id !== value}
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
