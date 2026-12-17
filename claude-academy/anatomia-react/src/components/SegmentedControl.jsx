// A row of buttons that look like one control.
// With `value`, it is a choice (the active button gets aria-pressed).
// Without `value`, the buttons are plain actions.
export default function SegmentedControl({ label, options, value, onChange, idPrefix }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          id={idPrefix ? `${idPrefix}-${option.id}` : undefined}
          aria-pressed={value === undefined ? undefined : value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
