import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import Scene3D from '../../lib/scene3d.js';

// Hosts the three.js scene. The scene lives outside React (lib/scene3d.js);
// this component creates it, keeps it in sync with the props and removes it.
// `ref` exposes the camera commands (setView, reset, focusIds, focusRegion).
export default function Viewer3D({ ref, manifest, catalog, active, shownSystems, selectedIds, fade, hoverId, onHover, onPick, onStatus }) {
  const hostRef = useRef(null);
  const sceneRef = useRef(null);
  const [failed, setFailed] = useState(false);

  // The scene calls these. Keeping the latest ones in a ref avoids rebuilding the scene.
  const callbacks = useRef({});
  callbacks.current = { onHover, onPick, onStatus };

  useEffect(() => {
    let scene;
    try {
      scene = new Scene3D(hostRef.current, {
        manifest,
        catalog,
        onHover: (...args) => callbacks.current.onHover(...args),
        onPick: (...args) => callbacks.current.onPick(...args),
        onStatus: (...args) => callbacks.current.onStatus(...args),
      });
    } catch (error) {
      console.error('3D viewer failed:', error);
      setFailed(true);
      return undefined;
    }
    sceneRef.current = scene;
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, [manifest, catalog]);

  useEffect(() => {
    sceneRef.current?.setActive(active);
  }, [active, manifest, catalog]);

  const shownKey = [...shownSystems].sort().join(',');
  useEffect(() => {
    sceneRef.current?.setShownSystems(shownKey ? shownKey.split(',') : []);
  }, [shownKey, manifest, catalog]);

  const selectedKey = selectedIds.join('|');
  useEffect(() => {
    sceneRef.current?.setSelected(selectedKey ? selectedKey.split('|') : []);
  }, [selectedKey, manifest, catalog]);

  useEffect(() => {
    sceneRef.current?.setFade(fade);
  }, [fade, manifest, catalog]);

  useEffect(() => {
    sceneRef.current?.setHover(hoverId);
  }, [hoverId, manifest, catalog]);

  useImperativeHandle(ref, () => ({
    setView: (name) => sceneRef.current?.setView(name),
    reset: () => sceneRef.current?.reset(),
    focusIds: (ids) => sceneRef.current?.focusIds(ids),
    focusRegion: (min, max) => sceneRef.current?.focusRegion(min, max),
  }));

  return (
    <div className="viewer-host" id="viewer-host" ref={hostRef}>
      {failed && (
        <p className="viewer-error">
          Não foi possível iniciar o 3D neste navegador. Verifique se a aceleração de hardware (WebGL) está ativada.
        </p>
      )}
    </div>
  );
}
