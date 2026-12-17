import { LAYERS, SYSTEMS_3D } from '../../data/systems3d.js';

const CAMERA = [
  { id: 'front', label: 'Frente' },
  { id: 'back', label: 'Costas' },
  { id: 'left', label: 'Esquerda' },
  { id: 'right', label: 'Direita' },
];

// Buttons over the 3D stage: camera positions and layers.
export default function Toolbar3D({ layers, onLayer, fade, onFade, onView, onReset, status }) {
  const loading = status.loading.map((s) => SYSTEMS_3D[s].name.toLowerCase());
  return (
    <div className="stage-tools">
      <div className="tool-group" role="group" aria-label="Posição da câmera">
        {CAMERA.map((view) => (
          <button key={view.id} type="button" className="chip" data-view3d={view.id} onClick={() => onView(view.id)}>
            {view.label}
          </button>
        ))}
        <button type="button" className="chip" data-view3d="reset" onClick={onReset}>
          Reiniciar
        </button>
      </div>

      <div className="tool-group" role="group" aria-label="Camadas">
        {LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            className="chip"
            id={`btn-layer-${layer.id}`}
            aria-pressed={layers[layer.id]}
            onClick={() => onLayer(layer.id)}
          >
            {layer.label}
          </button>
        ))}
        <button type="button" className="chip" id="btn-fade" aria-pressed={fade} onClick={onFade}>
          Esmaecer o resto
        </button>
      </div>

      <p className="tool-status" role="status" aria-live="polite">
        {status.error ? `Erro ao carregar o modelo: ${status.error}` : loading.length ? `Carregando ${loading.join(', ')}…` : ''}
      </p>
    </div>
  );
}
