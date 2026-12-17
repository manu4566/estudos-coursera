export default function Credits() {
  return (
    <footer className="credits">
      <p>
        Ilustrações do pacote{' '}
        <a href="https://github.com/gxa/anatomogram" target="_blank" rel="noopener">
          Anatomogram
        </a>{' '}
        (Expression Atlas, EMBL-EBI), licença Apache-2.0. Arte do corpo: Sjef e Kevin Redon, via Wikimedia Commons (CC0). Ontologia UBERON.
        Conteúdo educativo; não substitui orientação médica.
      </p>
      <p>
        Modelo 3D:{' '}
        <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener">
          BodyParts3D
        </a>
        , © The Database Center for Life Science, licença{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">
          CC BY 4.0
        </a>
        . Malhas simplificadas e empacotadas pelo projeto{' '}
        <a href="https://github.com/ashemag/human-atlas" target="_blank" rel="noopener">
          Human Atlas
        </a>{' '}
        (MIT), simplificadas de novo e divididas por sistema aqui. Renderização com{' '}
        <a href="https://threejs.org" target="_blank" rel="noopener">
          three.js
        </a>{' '}
        (MIT).
      </p>
    </footer>
  );
}
