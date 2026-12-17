import { useEffect, useRef } from 'react';

const STEPS = {
  '2d': [
    'Passe o mouse sobre a ilustração para identificar as estruturas.',
    'Clique para abrir o painel, com abas de resumo, função, clínica e dados.',
    'Use o índice, a busca e os filtros por sistema. Eles funcionam com o teclado.',
    'Troque para a vista do encéfalo para ver as regiões do cérebro em detalhe.',
    'Onde houver o botão "Ver em 3D", a mesma estrutura abre no modelo tridimensional.',
  ],
  '3d': [
    'Arraste para girar, use a roda para aproximar e arraste com o botão direito para mover.',
    'Passe o mouse para identificar. Clique para estudar origem, inserção, inervação e ação.',
    'Escolha uma estrutura no índice para a câmera ir até ela, ou use os botões de região no topo.',
    'Ligue e desligue as camadas (pele, músculos, esqueleto, órgãos, vasos, nervos). Cada uma só é carregada na primeira vez que você a liga.',
    'Estruturas em inglês ainda não têm texto de estudo. As que têm texto aparecem em português.',
  ],
};

export default function HelpDialog({ open, mode, onClose }) {
  const dialogRef = useRef(null);

  // The <dialog> element is opened and closed by method calls, not by props.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      id="help"
      ref={dialogRef}
      aria-labelledby="help-title"
      onClose={onClose}
      // A click on the dark backdrop lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="help-card">
        <div className="help-head">
          <div>
            <p className="brand-label">{mode === '3d' ? 'Modo 3D' : 'Modo 2D'}</p>
            <h2 id="help-title">Como usar</h2>
          </div>
          <button type="button" className="help-close" id="help-close" onClick={onClose}>
            Fechar
          </button>
        </div>

        <ol className="steps">
          {STEPS[mode].map((text, i) => (
            <li key={text}>
              <span className="num mono">{String(i + 1).padStart(2, '0')}</span>
              <span>{text}</span>
            </li>
          ))}
        </ol>

        <p className="help-keys">
          <span className="mono">Esc</span> limpa a seleção. Em cada painel, <span className="mono">Anterior</span> e{' '}
          <span className="mono">Próxima</span> percorrem a lista na ordem do índice.
        </p>
      </div>
    </dialog>
  );
}
