import { useEffect, useState } from 'react';
import { buildCatalog } from '../lib/catalog3d.js';

// Loads the 3D manifest (a small JSON) once and builds the catalog from it.
// Returns { manifest, catalog } while loading or on error they are null.
export default function useCatalog() {
  const [state, setState] = useState({ manifest: null, catalog: null, error: null });

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}models/manifest.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`manifest: HTTP ${response.status}`);
        return response.json();
      })
      .then((manifest) => {
        if (!cancelled) setState({ manifest, catalog: buildCatalog(manifest), error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ manifest: null, catalog: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
