import { BODY_REGIONS } from '../data/systems3d.js';
import SegmentedControl from './SegmentedControl.jsx';

const MODES = [
  { id: '2d', label: '2D' },
  { id: '3d', label: '3D' },
];
const VIEWS_2D = [
  { id: 'body', label: 'Corpo' },
  { id: 'brain', label: 'Encéfalo' },
];

// The first control (left slot) depends on the mode. Everything to its right
// has a fixed position, so switching modes never moves the 2D | 3D button.
export default function Header({ mode, onMode, view2d, onView2d, onRegion, soundOn, onToggleSound, onHelp }) {
  return (
    <header className="topbar">
      <div className="brand">
        <p className="brand-label">Atlas</p>
        <h1>Anatomia Humana</h1>
      </div>

      <div className="controls">
        {mode === '2d' ? (
          <SegmentedControl label="Vista da ilustração" options={VIEWS_2D} value={view2d} onChange={onView2d} idPrefix="btn" />
        ) : (
          <SegmentedControl label="Aproximar por região" options={BODY_REGIONS} onChange={onRegion} idPrefix="btn-region" />
        )}
        <SegmentedControl label="Modo de visualização" options={MODES} value={mode} onChange={onMode} idPrefix="btn-mode" />

        <button type="button" id="btn-sound" className="sound" aria-pressed={soundOn} onClick={onToggleSound}>
          <span className="sound-label">Som</span>
          <span className="sound-state">{soundOn ? 'ligado' : 'desligado'}</span>
        </button>
        <button type="button" id="btn-help" className="help-btn" aria-haspopup="dialog" onClick={onHelp}>
          Como usar
        </button>
      </div>
    </header>
  );
}
