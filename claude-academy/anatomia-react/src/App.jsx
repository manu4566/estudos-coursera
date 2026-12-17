import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { STRUCTURES_2D, SYSTEMS_2D } from './data/structures2d.js';
import { AVAILABILITY } from './lib/svg2d.js';
import { Sound } from './lib/sound.js';
import useCatalog from './hooks/useCatalog.js';
import Header from './components/Header.jsx';
import HelpDialog from './components/HelpDialog.jsx';
import Credits from './components/Credits.jsx';
import Atlas2D from './features/atlas2d/Atlas2D.jsx';

// three.js is the biggest dependency; it is only downloaded when 3D is first opened.
const Atlas3D = lazy(() => import('./features/atlas3d/Atlas3D.jsx'));

// Where the page starts, from the address: ?mode=3d and #<structure id>.
function readAddress() {
  const params = new URLSearchParams(location.search);
  const hash = location.hash.slice(1);
  const is2d = hash.startsWith('UBERON_') && AVAILABILITY[hash];
  const preferredView = is2d && AVAILABILITY[hash][STRUCTURES_2D[hash].view] ? STRUCTURES_2D[hash].view : 'body';
  return {
    mode: params.get('mode') === '3d' ? '3d' : '2d',
    id2d: is2d ? hash : null,
    view2d: params.get('view') === 'brain' ? 'brain' : is2d ? preferredView : 'body',
    hash3d: hash && !hash.startsWith('UBERON_') ? hash : null,
  };
}

export default function App() {
  const initial = useRef(readAddress()).current;
  const [mode, setMode] = useState(initial.mode);
  const [view2d, setView2d] = useState(initial.view2d);
  const [selected2d, setSelected2d] = useState(initial.id2d);
  const [selection3d, setSelection3d] = useState(null); // { ids, via } | null
  const [visited3d, setVisited3d] = useState(initial.mode === '3d' || Boolean(initial.hash3d));
  const [helpOpen, setHelpOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(Sound.isEnabled());
  const { manifest, catalog, error } = useCatalog();
  const atlas3d = useRef(null);

  /* --------------------------- navigation --------------------------- */

  function goTo(nextMode, withSound = true) {
    if (nextMode === '3d') setVisited3d(true);
    setMode(nextMode);
    if (withSound) Sound.view();
  }

  function changeView2d(view, withSound = true) {
    setView2d(view);
    if (withSound) Sound.view();
  }

  function open3d(ids, via) {
    setSelection3d({ ids, via });
    goTo('3d');
  }

  function open2d(uberon) {
    setSelected2d(uberon);
    const preferred = STRUCTURES_2D[uberon].view;
    setView2d(AVAILABILITY[uberon][preferred] ? preferred : Object.keys(AVAILABILITY[uberon])[0]);
    goTo('2d');
  }

  // Buttons inside the panels ("Abrir a vista...", "Ver em 3D", "Ver no 2D").
  function handleAction(action) {
    if (action.id === 'open-view') changeView2d(action.view);
    if (action.id === 'open-3d') open3d(action.ids, selected2d);
    if (action.id === 'open-2d') open2d(action.uberon);
  }

  /* ----------------------- address and keyboard ----------------------- */

  // A 3D structure in the address can only be checked once the catalog is loaded.
  useEffect(() => {
    if (!catalog) return;
    const hash = initial.hash3d;
    if (!hash) return;
    if (catalog.byId.has(hash)) setSelection3d({ ids: [hash], via: null });
    else if (catalog.idsByUberon.has(hash)) setSelection3d({ ids: catalog.idsByUberon.get(hash), via: hash });
  }, [catalog, initial.hash3d]);

  // Mode 3D with a 2D id in the address (a "Ver em 3D" link) also works.
  useEffect(() => {
    if (!catalog || initial.mode !== '3d' || !initial.id2d) return;
    const ids = catalog.idsByUberon.get(initial.id2d);
    if (ids) setSelection3d({ ids, via: initial.id2d });
  }, [catalog, initial.mode, initial.id2d]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    params.delete('mode');
    if (mode === '3d') params.set('mode', '3d');
    const query = params.toString() ? `?${params}` : '';
    const key = mode === '3d' ? (selection3d?.via ?? selection3d?.ids[0] ?? '') : (selected2d ?? '');
    try {
      history.replaceState(null, '', location.pathname + query + (key ? `#${key}` : ''));
    } catch {
      /* some browsers block this on file:// */
    }
  }, [mode, selected2d, selection3d]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== 'Escape' || document.querySelector('#help')?.open) return;
      if (mode === '2d' && selected2d) {
        setSelected2d(null);
        Sound.clear();
      }
      if (mode === '3d' && selection3d) {
        setSelection3d(null);
        Sound.clear();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mode, selected2d, selection3d]);

  /* ------------------------------ render ------------------------------ */

  const announcement =
    mode === '2d' && selected2d
      ? `Selecionado: ${STRUCTURES_2D[selected2d].namePt}. ${SYSTEMS_2D[STRUCTURES_2D[selected2d].system].name}.`
      : mode === '3d' && selection3d && catalog
        ? `Selecionado: ${catalog.byId.get(selection3d.ids[0]).label}.`
        : '';

  return (
    <>
      <a className="skip-link" href={mode === '2d' ? '#panel' : '#panel-3d'}>
        Ir para o painel de informações
      </a>

      <div className="app">
        <Header
          mode={mode}
          onMode={goTo}
          view2d={view2d}
          onView2d={changeView2d}
          onRegion={(id) => {
            atlas3d.current?.focusRegion(id);
            Sound.view();
          }}
          soundOn={soundOn}
          onToggleSound={() => {
            Sound.toggle();
            setSoundOn(Sound.isEnabled());
          }}
          onHelp={() => setHelpOpen(true)}
        />

        <div className="modes">
          <div className="layout" id="layout-2d" data-active={mode === '2d'}>
            <Atlas2D
              view={view2d}
              onView={changeView2d}
              selectedId={selected2d}
              onSelect={setSelected2d}
              catalog={catalog}
              onAction={handleAction}
            />
          </div>

          {visited3d && (
            <div className="layout" id="layout-3d" data-active={mode === '3d'}>
              {catalog ? (
                <Suspense fallback={<p className="loading-note">Carregando o modelo 3D…</p>}>
                  <Atlas3D
                    ref={atlas3d}
                    manifest={manifest}
                    catalog={catalog}
                    active={mode === '3d'}
                    selection={selection3d}
                    onSelect={setSelection3d}
                    onAction={handleAction}
                  />
                </Suspense>
              ) : (
                <p className="loading-note">
                  {error ? `Não foi possível carregar o modelo 3D: ${error.message}` : 'Carregando o modelo 3D…'}
                </p>
              )}
            </div>
          )}
        </div>

        <Credits />
      </div>

      <p className="sr-only" id="status" role="status" aria-live="polite">
        {announcement}
      </p>
      <HelpDialog open={helpOpen} mode={mode} onClose={() => setHelpOpen(false)} />
    </>
  );
}
