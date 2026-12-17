import { useState } from 'react';
import Tabs from './Tabs.jsx';

const TABS = [
  { id: 'summary', label: 'Resumo' },
  { id: 'action', label: 'Função' },
  { id: 'clinical', label: 'Clínica' },
  { id: 'data', label: 'Dados' },
];

function TextList({ items }) {
  return (
    <ul className="text-list">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

function EmptyPanel({ empty }) {
  return (
    <div className="panel-empty">
      <p className="brand-label">Nada selecionado</p>
      <h2>{empty.title}</h2>
      <p>{empty.text}</p>
      <p className="empty-tip">Precisa de ajuda? Use o botão &quot;Como usar&quot; no topo.</p>
      <p className="hint count">{empty.count}</p>
    </div>
  );
}

// Shows one entry (see data/entries.js). The same component serves the 2D and
// the 3D atlas. It stays mounted between selections, so the chosen tab and the
// keyboard focus on Anterior / Próxima are kept.
export default function StructurePanel({ id, idPrefix, entry, empty, onStep, onAction }) {
  const [tab, setTab] = useState('summary');

  if (!entry) {
    return (
      <section className="panel" id={id} aria-label="Informações da estrutura" tabIndex={-1}>
        <EmptyPanel empty={empty} />
      </section>
    );
  }

  const content = {
    summary: (
      <>
        <p className="summary">{entry.summary}</p>
        {entry.terms.length > 0 && (
          <div className="terms">
            {entry.terms.map((term) => (
              <span key={term} className="term">
                {term}
              </span>
            ))}
          </div>
        )}
        {entry.note && <p className="panel-note">{entry.note}</p>}
      </>
    ),
    action: (
      <>
        <p className="section-title">{entry.actionTitle}</p>
        {entry.action.length > 0 ? <TextList items={entry.action} /> : <p>Sem informações adicionais.</p>}
      </>
    ),
    clinical: (
      <>
        <p className="section-title">Aspectos clínicos</p>
        {entry.clinical.length > 0 ? <TextList items={entry.clinical} /> : <p>Sem informações adicionais.</p>}
        {!entry.placeholder && <p className="clinical-notice">Conteúdo educativo. Não substitui a avaliação de um profissional de saúde.</p>}
      </>
    ),
    data: (
      <>
        <p className="section-title">Dados de referência</p>
        <table className="data-table">
          <tbody>
            {entry.rows.map(([label, value]) => (
              <tr key={label}>
                <th>{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
  };

  return (
    <section className="panel" id={id} aria-label="Informações da estrutura" tabIndex={-1}>
      <div className="panel-head">
        <div className="panel-top">
          <span className="system-tag">
            <span className="chip-dot" style={{ '--c': entry.tag.color }} />
            {entry.tag.label}
          </span>
          <div className="panel-step">
            <button type="button" aria-label="Estrutura anterior do índice" onClick={() => onStep(-1)}>
              Anterior
            </button>
            <button type="button" aria-label="Próxima estrutura do índice" onClick={() => onStep(1)}>
              Próxima
            </button>
          </div>
        </div>
        <h2>{entry.namePt}</h2>
        <p className="name-en">{entry.subtitle}</p>
        {entry.actions.length > 0 && (
          <div className="panel-actions">
            {entry.actions.map((action) => (
              <button key={action.id} type="button" className="view-action" onClick={() => onAction(action)}>
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <Tabs
        idPrefix={idPrefix}
        label={`Informações sobre ${entry.namePt}`}
        tabs={TABS.map((t) => ({ ...t, content: content[t.id] }))}
        value={tab}
        onChange={setTab}
      />
    </section>
  );
}
